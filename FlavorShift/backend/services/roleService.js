exports.extractRoles = (recipeData) => {

  // Safety check
  if (!recipeData || !recipeData.data) {
    return [];
  }

  // Many APIs return array under data
  const recipes = recipeData.data;

  if (!Array.isArray(recipes) || recipes.length === 0) {
    return [];
  }

  const recipe = recipes[0];

  if (!recipe.ingredients || !Array.isArray(recipe.ingredients)) {
    return [];
  }

  const roles = [];

  recipe.ingredients.forEach((ingredient) => {
    roles.push({
      name: ingredient.name || ingredient,
      role: "primary" // simple default role
    });
  });

  return roles;
};
