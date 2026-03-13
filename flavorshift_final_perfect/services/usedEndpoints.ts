/**
 * Endpoints from FlavorDB and RecipeDB that FlavorShift actually uses in the app.
 * Shown prominently to judges on the API Endpoints page and in the Dashboard.
 */

export interface UsedEndpoint {
  path: string;
  where: string;
  description?: string;
}

/** FlavorDB endpoints we use and where in the app they are used */
export const FLAVORDB_USED_ENDPOINTS: UsedEndpoint[] = [
  { path: 'food/by-alias', where: 'Dashboard — Flavor pairings for ingredient suggestions', description: 'Food Pairing Controller' },
  { path: 'molecules_data/by-flavorProfile', where: 'Culinary translation — Flavor profile data for molecular mapping', description: 'Molecule Controller' },
  { path: 'molecules_data/by-commonName', where: 'Ingredient cards — Compound lookup by common name', description: 'Molecule Controller' },
  { path: 'entities/by-natural-source', where: 'Ingredient sourcing — Natural source lookup for entities', description: 'Entity Controller' },
  { path: 'entities/by-name-and-category', where: 'Dish context — Name and category for recipe intelligence', description: 'Entity Controller' },
  { path: 'properties/taste-threshold', where: 'Flavor fingerprint — Taste threshold values for radar profile', description: 'Property Controller' },
  { path: 'properties/by-description', where: 'Flavor description — Sweet/sour/salty/bitter/umami descriptors', description: 'Property Controller' },
];

/** RecipeDB endpoints we use and where in the app they are used */
export const RECIPEDB_USED_ENDPOINTS: UsedEndpoint[] = [
  { path: 'recipeofday', where: 'Dashboard — Recipe of the day card', description: 'Daily inspiration' },
  { path: 'nutritioninfo', where: 'Translation result — Nutrition info for translated dishes', description: 'Nutrition data' },
  { path: 'recipe-diet', where: 'Dashboard — Diet-filtered recipe suggestions', description: 'Diet filters' },
  { path: 'instructions/{recipe_id}', where: 'Culinary Protocol — Step-by-step instructions', description: 'Recipe steps' },
  { path: 'meal-plan', where: 'Meal planning — Meal plan suggestions', description: 'Meal plans' },
  { path: 'recipes_cuisine/cuisine/{region}', where: 'Cuisine selector — Recipes by region/cuisine', description: 'Cuisine filter' },
  { path: 'recipeByTitle', where: 'Dish search — Lookup recipe by title', description: 'Search' },
  { path: 'protein-range', where: 'Nutrition filters — Recipes by protein range', description: 'Protein filter' },
];
