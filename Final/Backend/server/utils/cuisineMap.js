export function getCuisineReplacement(ingredient, targetCuisine) {

  const map = {
    Japanese: {
      Butter: "Sesame Oil",
      Cream: "Silken Tofu",
      "Garam Masala": "Shichimi Togarashi",
      Tomato: "Miso + Mirin Base",
    },
    Italian: {
      "Garam Masala": "Italian Herb Blend",
      Cream: "Ricotta",
      Butter: "Olive Oil",
    }
  };

  return map[targetCuisine]?.[ingredient] || ingredient;
}
