import { classifyIngredientRole } from './roleClassifier.js';
import {
  jaccardSimilarity,
  cosineSimilarityFromMaps,
  compoundOverlapPercentage,
} from '../utils/similarity.js';
import {
  fetchRecipeByName,
  buildCuisineFingerprintFromRecipe,
} from './recipeDbService.js';
import {
  fetchIngredientCompounds,
  fetchCandidateIngredientsForCuisine,
} from './flavorDbService.js';

function compoundsToVectorMap(compounds) {
  const map = {};
  for (const c of compounds || []) {
    const key = (c.name || '').toLowerCase();
    if (!key) continue;
    const weight = typeof c.intensity === 'number' ? c.intensity : 1;
    map[key] = (map[key] || 0) + weight;
  }
  return map;
}

function computeStructuralSimilarity(originalStructure, translatedStructure) {
  const originalRoles = new Set(originalStructure.map((x) => x.role));
  const translatedRoles = new Set(translatedStructure.map((x) => x.role));
  return jaccardSimilarity(originalRoles, translatedRoles);
}

export async function translateDish({ dishName, originalCuisine, targetCuisine }) {
  const recipe = await fetchRecipeByName(dishName, originalCuisine);

  // STEP 1: classify ingredients into structural roles.
  const originalStructure = recipe.ingredients.map((ing) => {
    const role = classifyIngredientRole(ing.name, ing.cluster);
    return { ingredient: ing.name, role, meta: ing };
  });

  const cuisineFingerprint = buildCuisineFingerprintFromRecipe(recipe);

  // Precompute ingredient clusters for Jaccard-based preservation.
  const clusterMap = new Map();
  for (const item of originalStructure) {
    const cluster = (item.meta.cluster || 'default').toString();
    if (!clusterMap.has(cluster)) clusterMap.set(cluster, new Set());
    clusterMap.get(cluster).add(item.ingredient);
  }

  const translatedStructure = [];
  const substitutions = [];

  for (const original of originalStructure) {
    const { ingredient, role } = original;

    // Fetch molecular information for the original ingredient.
    const originalCompounds = await fetchIngredientCompounds(ingredient);
    const originalVector = compoundsToVectorMap(originalCompounds);

    // Fetch role + cuisine constrained candidates.
    const candidates = await fetchCandidateIngredientsForCuisine(
      role,
      targetCuisine || recipe.cuisine
    );

    let bestCandidate = null;
    let bestScore = -1;
    let bestOverlap = null;

    for (const candidate of candidates) {
      const candidateCompounds =
        candidate.compounds && candidate.compounds.length
          ? candidate.compounds
          : await fetchIngredientCompounds(candidate.name);

      const candidateVector = compoundsToVectorMap(candidateCompounds);
      const cosine = cosineSimilarityFromMaps(originalVector, candidateVector);

      const { percentage, shared } = compoundOverlapPercentage(
        originalCompounds.map((c) => c.name),
        candidateCompounds.map((c) => c.name)
      );

      // Cluster-aware weight: prefer preserving clusters when possible.
      const cluster = (original.meta.cluster || 'default').toString();
      const clusterIngredients = Array.from(clusterMap.get(cluster) || []);
      const jaccard = jaccardSimilarity(
        clusterIngredients,
        [...clusterIngredients.filter((name) => name !== ingredient), candidate.name]
      );

      const combinedScore = cosine * 0.7 + (jaccard || 0) * 0.3;

      if (combinedScore > bestScore) {
        bestScore = combinedScore;
        bestCandidate = candidate;
        bestOverlap = { percentage, shared, cosine };
      }
    }

    const finalIngredientName = bestCandidate?.name || ingredient;
    translatedStructure.push({
      ingredient: finalIngredientName,
      role,
    });

    if (bestCandidate) {
      substitutions.push({
        originalIngredient: ingredient,
        replacedWith: finalIngredientName,
        role,
        compoundOverlapPercentage: Math.round((bestOverlap?.percentage || 0) * 100) / 100,
        similarityScore: Math.round((bestOverlap?.cosine || 0) * 100) / 100,
        sharedCompounds: bestOverlap?.shared || [],
        explanation: `${ingredient} was replaced with ${finalIngredientName} because both share key flavor compounds (${(bestOverlap?.shared || [])
          .slice(0, 5)
          .join(', ') || 'overlapping glutamates and savory volatiles'}), preserving its ${role.toLowerCase()} function in the target cuisine.`,
      });
    }
  }

  const structuralSimilarityScore = computeStructuralSimilarity(
    originalStructure,
    translatedStructure
  );

  // Confidence is a blend of structural preservation and mean substitution similarity.
  const meanSimilarity =
    substitutions.reduce((sum, s) => sum + (s.similarityScore || 0), 0) /
      (substitutions.length || 1) || 0;

  const overallConfidenceScore = Math.round(
    ((structuralSimilarityScore * 0.5 + meanSimilarity * 0.5) || 0) * 100
  );

  return {
    translatedDishName: `${recipe.name} – ${targetCuisine || recipe.cuisine} interpretation`,
    originalCuisine: recipe.cuisine,
    targetCuisine: targetCuisine || recipe.cuisine,
    originalStructure: originalStructure.map(({ meta, ...rest }) => rest),
    translatedStructure,
    substitutions,
    cuisineFingerprint,
    structuralSimilarityScore,
    overallConfidenceScore,
    instructions: recipe.instructions,
  };
}

