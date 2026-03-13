/**
 * RecipeDB API integration.
 * Base URL and API key (if required) can be set in .env.local.
 * All endpoints listed are available via the request helper.
 */

const getApiKey = (): string => (import.meta.env.VITE_RECIPEDB_API_KEY as string) ?? '';

/** Base URL for RecipeDB API – set in .env.local if different */
export const RECIPEDB_API_BASE = import.meta.env.VITE_RECIPEDB_API_BASE ?? 'https://api.recipedb.com';

/** RecipeDB API endpoint paths used by this app */
export const RECIPEDB_ENDPOINTS = [
  'recipesinfo',
  'recipeofday',
  'recipe-day/with-ingredients-categories',
  'nutritioninfo',
  'micronutritioninfo',
  'recipes/range',
  'recipes_cuisine/cuisine/{region}',
  'recipeByTitle',
  'calories',
  'region-diet',
  'recipe-diet',
  'recipes-by-carbs',
  'instructions/{recipe_id}',
  'meal-plan',
  'ingredients/flavor/{flavor}',
  'byutensils/utensils',
  'recipes-method/{method}',
  'byenergy/energy',
  'by-ingredients-categories-title',
  'category',
  'search-recipe/{id}',
  'protein-range',
  'recipe-Day-category',
] as const;

export type RecipeDbEndpointPath = (typeof RECIPEDB_ENDPOINTS)[number];

export function getRecipeDbApiKey(): string {
  return getApiKey();
}

export function isRecipeDbConfigured(): boolean {
  return getApiKey().length > 0;
}

function resolvePath(path: string, params: Record<string, string> = {}): string {
  let out = path;
  Object.entries(params).forEach(([key, value]) => {
    out = out.replace(new RegExp(`\\{${key}\\}`, 'g'), encodeURIComponent(value));
  });
  return out;
}

/**
 * Request a RecipeDB endpoint. Use pathParams for {region}, {recipe_id}, {flavor}, {method}, {id}.
 */
export async function recipeDbRequest<T = unknown>(
  endpointPath: RecipeDbEndpointPath | string,
  options: RequestInit & { pathParams?: Record<string, string>; params?: Record<string, string> } = {}
): Promise<T> {
  const { pathParams = {}, params, ...fetchOptions } = options;
  const path = resolvePath(endpointPath, pathParams);
  const url = new URL(`${RECIPEDB_API_BASE}/${path}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };
  const key = getRecipeDbApiKey();
  if (key) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${key}`;
  }

  const res = await fetch(url.toString(), { ...fetchOptions, headers });
  if (!res.ok) throw new Error(`RecipeDB API error: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export function recipeDbEndpointUrl(
  endpointPath: string,
  pathParams?: Record<string, string>,
  queryParams?: Record<string, string>
): string {
  const path = resolvePath(endpointPath, pathParams ?? {});
  const url = new URL(`${RECIPEDB_API_BASE}/${path}`);
  if (queryParams) {
    Object.entries(queryParams).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  return url.toString();
}
