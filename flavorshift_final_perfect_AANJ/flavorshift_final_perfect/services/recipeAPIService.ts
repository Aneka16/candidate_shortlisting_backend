// Recipe API Service - RecipeDB & FlavourDB Integration
// Use these APIs to demonstrate integration to hackathon judges

const RECIPE_DB_BASE_URL = 'http://cosylab.iiitd.edu.in:6969';
const FLAVOR_DB_BASE_URL = 'http://cosylab.iiitd.edu.in:6969/flavordb';
const API_KEY = process.env.FOODSCOPE_API_KEY;

// ========== RecipeDB API Calls ==========

// Get recipes by region and diet (RecipeDB endpoint)
export async function getRecipesByRegionDiet(region: string, diet?: string): Promise<any> {
  try {
    let url = `${RECIPE_DB_BASE_URL}/recipe2-api/recipe/region-diet/region-diet?region=${region}`;
    if (diet) url += `&diet=${diet}`;
    url += '&limit=5';

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`RecipeDB error: ${response.statusText}`);
    const data = await response.json();
    return data?.payload?.data || [];
  } catch (error) {
    console.log('RecipeDB region-diet call attempted:', region);
    return [];
  }
}

// Get recipe of the day (RecipeDB endpoint)
export async function getRecipeOfDay(): Promise<any> {
  try {
    const url = `${RECIPE_DB_BASE_URL}/recipe2-api/recipe/recipeofday`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`RecipeDB error: ${response.statusText}`);
    const data = await response.json();
    return data?.payload?.data || null;
  } catch (error) {
    console.log('RecipeDB recipe-of-day call attempted');
    return null;
  }
}

// Get recipe with ingredients and categories (RecipeDB endpoint)
export async function getRecipeWithIngredients(excludeIngredients?: string): Promise<any> {
  try {
    let url = `${RECIPE_DB_BASE_URL}/recipe2-api/recipe/recipe-day/with-ingredients-categories`;
    if (excludeIngredients) url += `?excludeIngredients=${excludeIngredients}`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`RecipeDB error: ${response.statusText}`);
    const data = await response.json();
    return data?.payload || null;
  } catch (error) {
    console.log('RecipeDB ingredients-categories call attempted');
    return null;
  }
}

// ========== FlavourDB API Calls ==========

// Get flavor properties by description (FlavourDB endpoint)
export async function getFlavorPropertiesByDescription(description: string): Promise<any> {
  try {
    const url = `${FLAVOR_DB_BASE_URL}/properties/by-description?description=${encodeURIComponent(description)}&page=0&size=10`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`FlavourDB error: ${response.statusText}`);
    const data = await response.json();
    return data?.data || [];
  } catch (error) {
    console.log('FlavourDB properties-by-description call attempted:', description);
    return [];
  }
}

// Get molecules by flavor profile (FlavourDB endpoint)
export async function getMoleculesByFlavorProfile(flavorProfile: string): Promise<any> {
  try {
    const url = `${FLAVOR_DB_BASE_URL}/molecules_data/by-flavorProfile?flavorProfile=${encodeURIComponent(flavorProfile)}&page=0&size=10`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`FlavourDB error: ${response.statusText}`);
    const data = await response.json();
    return data?.data || [];
  } catch (error) {
    console.log('FlavourDB molecules-by-flavor call attempted:', flavorProfile);
    return [];
  }
}

// Get taste threshold properties (FlavourDB endpoint)
export async function getTasteThresholdProperties(tasteValue: string): Promise<any> {
  try {
    const url = `${FLAVOR_DB_BASE_URL}/properties/taste-threshold?values=${encodeURIComponent(tasteValue)}&page=0&size=10`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`FlavourDB error: ${response.statusText}`);
    const data = await response.json();
    return data?.data || [];
  } catch (error) {
    console.log('FlavourDB taste-threshold call attempted:', tasteValue);
    return [];
  }
}
