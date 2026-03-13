/**
 * Foodoscope API integration.
 * Uses FOODOscope_API_KEY from .env.local (see vite.config.ts).
 * All endpoints are available; use the request helper or specific methods.
 */

const getApiKey = (): string => process.env.FOODOscope_API_KEY ?? '';

/** Base URL for Foodoscope API */
export const FOODOscope_API_BASE = 'https://api.foodoscope.com';

/** All Foodoscope API endpoint paths used by this app */
export const FOODOscope_ENDPOINTS = [
  'taste-threshold',
  'synthesis',
  'by-tradeAssociationGuidelines',
  'by-naturalOccurrence',
  'by-nas',
  'by-jecfa',
  'by-iofi-categorisation',
  'by-flNo',
  'by-fema',
  'by-einecs',
  'by-description',
  'by-coe',
  'by-coe-approval',
  'by-aromaThresholdValues',
  'by-surfaceArea',
  'by-rotatableBonds',
  'by-numberOfAtoms',
  'by-numRings',
  'by-energy',
  'by-aromaticRings',
  'by-aromaticBonds',
  'by-alogp',
  'filter-by-weight-range',
  'filter-by-weight-from',
  'filter-by-type',
  'filter-by-hbd-count',
  'filter-by-hba-count',
  'by-topologicalPolarSurfaceArea',
  'by-pubchemId',
  'by-monoisotopicMass',
  'by-heavyAtomCount',
  'by-functionalGroups',
  'by-flavorProfile',
  'by-femaFlavorProfile',
  'by-commonName',
  'by-natural-source',
  'by-name-and-category',
  'by-entity-alias-readable',
] as const;

export type FoodoscopeEndpoint = (typeof FOODOscope_ENDPOINTS)[number];

export function getFoodoscopeApiKey(): string {
  return getApiKey();
}

export function isFoodoscopeConfigured(): boolean {
  return getApiKey().length > 0 && getApiKey() !== 'your_foodoscope_api_key_here';
}

/**
 * Generic request to a Foodoscope endpoint.
 * @param endpoint - Path segment (e.g. 'by-commonName', 'taste-threshold')
 * @param options - fetch options (method, body, query params via URL)
 */
export async function foodoscopeRequest<T = unknown>(
  endpoint: FoodoscopeEndpoint | string,
  options: RequestInit & { params?: Record<string, string> } = {}
): Promise<T> {
  const key = getFoodoscopeApiKey();
  if (!key) throw new Error('FOODOscope_API_KEY is not set in .env.local');

  const { params, ...fetchOptions } = options;
  const url = new URL(`${FOODOscope_API_BASE}/${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }

  const res = await fetch(url.toString(), {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
      ...fetchOptions.headers,
    },
  });
  if (!res.ok) throw new Error(`Foodoscope API error: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

/** Build full URL for an endpoint (e.g. for display or docs). */
export function foodoscopeEndpointUrl(endpoint: string, params?: Record<string, string>): string {
  const url = new URL(`${FOODOscope_API_BASE}/${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  return url.toString();
}
