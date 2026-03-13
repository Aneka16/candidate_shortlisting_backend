
export interface Ingredient {
  name: string;
  role: 'Aromatic Base' | 'Fat Medium' | 'Umami Source' | 'Acid Component' | 'Texture Element' | 'Garnish' | 'Main' | 'Spice/Flavoring';
  originalName?: string;
  chemicalMatch?: string;
  similarityScore: number;
}

export interface CuisineFingerprint {
  name: string;
  sweet: number;
  sour: number;
  salty: number;
  bitter: number;
  umami: number;
  spicy: number;
}

export interface TranslationResult {
  translatedDishName: string;
  originalCuisine: string;
  targetCuisine: string;
  ingredients: Ingredient[];
  instructions: string[];
  explanation: string;
  compoundOverlap: number;
  overallSimilarity: number;
  fingerprint: CuisineFingerprint;
  structuralMapping: {
    original: string;
    translated: string;
    role: string;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
}
