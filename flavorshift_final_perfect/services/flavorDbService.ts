/**
 * FlavorDB API integration.
 * Matches the official FlavorDB API (Postman collection).
 * Base URL: http://cosylab.iiitd.edu.in:6969/flavordb
 * Auth: Bearer token via VITE_FLAVORDB_API_KEY (or authToken in Postman).
 */

const getAuthToken = (): string => (import.meta.env.VITE_FLAVORDB_API_KEY as string) ?? '';

/** Base URL for FlavorDB API (from Postman collection) */
export const FLAVORDB_API_BASE =
  import.meta.env.VITE_FLAVORDB_API_BASE ?? 'http://cosylab.iiitd.edu.in:6969/flavordb';

/**
 * All FlavorDB API endpoint paths (from Postman "FlavorDB API - Complete Collection").
 * Grouped by controller for reference.
 */
export const FLAVORDB_ENDPOINTS = [
  // Property Controller – regulatory and industry classification
  'properties/taste-threshold',
  'properties/synthesis',
  'properties/by-tradeAssociationGuidelines',
  'properties/by-naturalOccurrence',
  'properties/by-nas-range',
  'properties/by-jecfa-range',
  'properties/by-iofi-categorisation',
  'properties/by-flNo-range',
  'properties/by-fema-range',
  'properties/by-einecs',
  'properties/by-description',
  'properties/by-coe-range',
  'properties/by-coe-approval',
  'properties/by-aromaThresholdValues',
  // More Property Controller – chemical/physical property data
  'more_properties/by-surfaceArea-range',
  'more_properties/by-rotatableBonds-range',
  'more_properties/by-numberOfAtoms-range',
  'more_properties/by-numRings-range',
  'more_properties/by-energy-range',
  'more_properties/by-aromaticRings-range',
  'more_properties/by-aromaticBonds-range',
  'more_properties/by-alogp-range',
  'more_properties/by-pubchemId-range',
  // Molecule Controller – flavor molecules and chemical properties
  'molecules_data/filter-by-weight-range',
  'molecules_data/filter-by-type',
  'molecules_data/filter-by-hbd-count-range',
  'molecules_data/filter-by-hba-count-range',
  'molecules_data/by-topologicalPolarSurfaceArea-range',
  'molecules_data/by-pubchemId-range',
  'molecules_data/by-monoisotopicMass-range',
  'molecules_data/by-heavyAtomCount-range',
  'molecules_data/by-functionalGroups',
  'molecules_data/by-flavorProfile',
  'molecules_data/by-femaFlavorProfile',
  'molecules_data/by-commonName',
  // Entity Controller – food items and ingredients
  'entities/by-natural-source',
  'entities/by-name-and-category',
  'entities/by-entity-alias-readable',
  // Food Pairing Controller – flavor pairings
  'food/by-alias',
] as const;

export type FlavorDbEndpointPath = (typeof FLAVORDB_ENDPOINTS)[number];

export function getFlavorDbApiKey(): string {
  return getAuthToken();
}

export function isFlavorDbConfigured(): boolean {
  return getAuthToken().length > 0;
}

/**
 * Request a FlavorDB endpoint.
 * Pass query params via options.params (e.g. page, size, values, min, max, commonName, flavorProfile).
 */
export async function flavorDbRequest<T = unknown>(
  endpointPath: FlavorDbEndpointPath | string,
  options: RequestInit & { params?: Record<string, string> } = {}
): Promise<T> {
  const { params, ...fetchOptions } = options;
  const url = new URL(`${FLAVORDB_API_BASE}/${endpointPath}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...fetchOptions.headers,
  };
  const token = getAuthToken();
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url.toString(), { ...fetchOptions, headers });
  if (!res.ok) throw new Error(`FlavorDB API error: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

/** Build full URL for an endpoint (e.g. for display or docs). */
export function flavorDbEndpointUrl(
  endpointPath: string,
  queryParams?: Record<string, string>
): string {
  const url = new URL(`${FLAVORDB_API_BASE}/${endpointPath}`);
  if (queryParams) {
    Object.entries(queryParams).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  return url.toString();
}

/** Example query params from Postman (for reference) */
export const FLAVORDB_EXAMPLE_PARAMS = {
  'properties/taste-threshold': { values: 'fruity', page: '0', size: '20' },
  'properties/synthesis': { page: '0', size: '20' },
  'properties/by-description': { description: 'sweet', page: '0', size: '20' },
  'molecules_data/by-commonName': { commonName: 'vanillin', page: '0', size: '20' },
  'molecules_data/by-flavorProfile': { flavorProfile: 'sweet', page: '0', size: '20' },
  'entities/by-natural-source': { naturalSource: 'apple', page: '0', size: '20' },
  'entities/by-name-and-category': { name: 'apple', category: 'fruit', page: '0', size: '20' },
  'entities/by-entity-alias-readable': { aliasReadable: 'apple', page: '0', size: '20' },
  'food/by-alias': { food_pair: 'mango' },
} as Record<string, Record<string, string>>;
