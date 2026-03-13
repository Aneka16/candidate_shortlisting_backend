export function jaccardSimilarity(setA, setB) {
  const a = new Set(setA || []);
  const b = new Set(setB || []);
  if (a.size === 0 && b.size === 0) return 1;

  let intersectionCount = 0;
  for (const val of a) {
    if (b.has(val)) intersectionCount += 1;
  }
  const unionCount = new Set([...a, ...b]).size;
  if (unionCount === 0) return 0;
  return intersectionCount / unionCount;
}

export function cosineSimilarityFromMaps(mapA, mapB) {
  const keys = new Set([
    ...Object.keys(mapA || {}),
    ...Object.keys(mapB || {}),
  ]);
  if (keys.size === 0) return 0;

  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (const key of keys) {
    const a = mapA?.[key] ?? 0;
    const b = mapB?.[key] ?? 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  }

  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export function compoundOverlapPercentage(compoundsA, compoundsB) {
  const a = new Set((compoundsA || []).map((c) => c.toLowerCase()));
  const b = new Set((compoundsB || []).map((c) => c.toLowerCase()));
  if (a.size === 0 && b.size === 0) return { percentage: 0, shared: [] };

  const shared = [];
  for (const val of a) {
    if (b.has(val)) shared.push(val);
  }
  const unionSize = new Set([...a, ...b]).size;
  const percentage = unionSize === 0 ? 0 : (shared.length / unionSize) * 100;
  return { percentage, shared };
}

