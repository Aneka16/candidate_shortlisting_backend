import axios from 'axios';

// Wrapper around Foodoscope FlavorDB.
// The exact endpoints can be updated for the hackathon;
// this module isolates all HTTP interactions.

const BASE_URL =
  process.env.FOODOSCOPE_FLAVORDB_BASE_URL ||
  'https://api.foodoscope.example/flavordb';

const API_KEY = process.env.FOODOSCOPE_FLAVORDB_API_KEY;

function authHeaders() {
  const headers = {};
  if (API_KEY) headers['x-api-key'] = API_KEY;
  return headers;
}

export async function fetchIngredientCompounds(ingredientName) {
  // Assumed endpoint for an ingredient -> compounds.
  const url = `${BASE_URL}/ingredients/compounds`;

  const { data } = await axios.get(url, {
    headers: authHeaders(),
    params: { q: ingredientName },
  });

  const compounds = data?.compounds || data || [];

  return (compounds || []).map((c) => ({
    name: c.name || c.compound || c.label,
    intensity: typeof c.intensity === 'number' ? c.intensity : 1,
  }));
}

export async function fetchCandidateIngredientsForCuisine(role, targetCuisine) {
  // Assumed endpoint: ingredients by cuisine and structural role.
  const url = `${BASE_URL}/ingredients/by-cuisine`;

  const { data } = await axios.get(url, {
    headers: authHeaders(),
    params: {
      cuisine: targetCuisine,
      role,
    },
  });

  return (data?.ingredients || data || []).map((ing) => ({
    name: ing.name || ing.ingredient || ing.label,
    role: ing.role || role,
    cuisine: ing.cuisine || targetCuisine,
    // Optional: pre-attached compound list if API supports it.
    compounds: ing.compounds || [],
  }));
}

