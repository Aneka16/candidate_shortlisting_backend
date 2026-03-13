import axios from 'axios';

// Thin wrapper around Foodoscope RecipeDB.
// Actual base URL and API key are injected via environment variables so
// hackathon-provided endpoints can be used without code changes.

const BASE_URL =
  process.env.FOODOSCOPE_RECIPEDB_BASE_URL ||
  'https://api.foodoscope.example/recipedb';

const API_KEY = process.env.FOODOSCOPE_RECIPEDB_API_KEY;

function authHeaders() {
  const headers = {};
  if (API_KEY) headers['x-api-key'] = API_KEY;
  return headers;
}

export async function fetchRecipeByName(dishName, originalCuisineHint) {
  // Assumed endpoint shape – adjust to real Foodoscope docs as needed.
  const url = `${BASE_URL}/recipes/search`;

  const { data } = await axios.get(url, {
    headers: authHeaders(),
    params: {
      q: dishName,
      cuisine: originalCuisineHint,
      limit: 1,
      include_clusters: true,
      include_frequent_itemsets: true,
    },
  });

  const recipe = Array.isArray(data?.recipes) ? data.recipes[0] : data;
  if (!recipe) {
    throw new Error('Recipe not found in RecipeDB');
  }

  // Normalize into a backend-friendly shape.
  return {
    id: recipe.id || recipe._id || recipe.recipe_id,
    name: recipe.name || recipe.title,
    cuisine: recipe.cuisine?.name || recipe.cuisine || originalCuisineHint,
    ingredients: (recipe.ingredients || []).map((ing) => ({
      name: ing.name || ing.ingredient || ing.label,
      quantity: ing.quantity,
      unit: ing.unit,
      state: ing.state,
      cluster: ing.cluster || ing.group || null,
      category: ing.category || null,
    })),
    instructions:
      recipe.instructions ||
      recipe.steps ||
      [],
    clusters: recipe.ingredient_clusters || recipe.clusters || [],
    frequentItemsets: recipe.frequent_itemsets || [],
  };
}

export function buildCuisineFingerprintFromRecipe(recipe) {
  // Very lightweight cuisine fingerprint: ingredient category distribution
  // and structural role histogram (roles are filled later).
  const categoryCounts = {};
  for (const ing of recipe.ingredients || []) {
    const cat = (ing.category || 'unknown').toLowerCase();
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  }

  const total = Object.values(categoryCounts).reduce((a, b) => a + b, 0) || 1;
  const normalized = {};
  for (const [cat, count] of Object.entries(categoryCounts)) {
    normalized[cat] = count / total;
  }

  return {
    categories: normalized,
  };
}

