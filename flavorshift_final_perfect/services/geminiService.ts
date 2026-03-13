import { GoogleGenAI, Type } from "@google/genai";
import { TranslationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const translationSchema = {
  type: Type.OBJECT,
  properties: {
    translatedDishName: { type: Type.STRING },
    originalCuisine: { type: Type.STRING },
    targetCuisine: { type: Type.STRING },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          originalName: { type: Type.STRING },
          role: { type: Type.STRING },
          chemicalMatch: { type: Type.STRING },
          similarityScore: { type: Type.NUMBER }
        },
        required: ["name", "role", "similarityScore"]
      }
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    explanation: { type: Type.STRING },
    compoundOverlap: { type: Type.NUMBER },
    overallSimilarity: { type: Type.NUMBER },
    fingerprint: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        sweet: { type: Type.NUMBER },
        sour: { type: Type.NUMBER },
        salty: { type: Type.NUMBER },
        bitter: { type: Type.NUMBER },
        umami: { type: Type.NUMBER },
        spicy: { type: Type.NUMBER }
      }
    },
    structuralMapping: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING },
          translated: { type: Type.STRING },
          role: { type: Type.STRING }
        }
      }
    }
  },
  required: [
    "translatedDishName",
    "ingredients",
    "instructions",
    "explanation",
    "compoundOverlap",
    "overallSimilarity",
    "fingerprint"
  ]
};

const cache = new Map<string, TranslationResult>();
const CACHE_MAX = 30;

function cacheKey(dish: string, from: string, to: string): string {
  return `${dish.trim().toLowerCase()}|${from}|${to}`;
}

function normalizeResult(raw: TranslationResult, fromCuisine: string, toCuisine: string): TranslationResult {
  return {
    ...raw,
    originalCuisine: raw.originalCuisine ?? fromCuisine,
    targetCuisine: raw.targetCuisine ?? toCuisine,
    fingerprint: {
      name: raw.fingerprint?.name ?? toCuisine,
      sweet: raw.fingerprint?.sweet ?? 5,
      sour: raw.fingerprint?.sour ?? 5,
      salty: raw.fingerprint?.salty ?? 5,
      bitter: raw.fingerprint?.bitter ?? 5,
      umami: raw.fingerprint?.umami ?? 5,
      spicy: raw.fingerprint?.spicy ?? 5,
    },
    structuralMapping: Array.isArray(raw.structuralMapping) ? raw.structuralMapping : [],
  };
}

export async function translateCuisine(
  dishName: string,
  fromCuisine: string,
  toCuisine: string
): Promise<TranslationResult> {
  const key = cacheKey(dishName, fromCuisine, toCuisine);
  const cached = cache.get(key);
  if (cached) return cached;

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Translate "${dishName}" from ${fromCuisine} to ${toCuisine} cuisine. Use ingredient roles (Aromatic Base, Fat Medium, Umami Source, Acid, Texture, Garnish). Pick ${toCuisine} ingredients that match each role. Output JSON only.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: translationSchema,
      temperature: 0.4,
      maxOutputTokens: 2048,
      thinkingConfig: { thinkingBudget: 0 }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  const raw = JSON.parse(text) as TranslationResult;
  const result = normalizeResult(raw, fromCuisine, toCuisine);

  cache.set(key, result);
  if (cache.size > CACHE_MAX) {
    const first = cache.keys().next().value;
    if (first) cache.delete(first);
  }
  return result;
}
