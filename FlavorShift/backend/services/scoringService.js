exports.calculateCompatibility = (originalFlavor, candidateFlavor) => {
  if (!originalFlavor || !candidateFlavor) return 0;

  const overlap = originalFlavor.compounds.filter(comp =>
    candidateFlavor.compounds.includes(comp)
  );

  const score = (overlap.length /
    originalFlavor.compounds.length) * 100;

  return Math.round(score);
};
