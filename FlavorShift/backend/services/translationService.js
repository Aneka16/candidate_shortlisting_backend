const { getRecipeByTitle } = require("./recipeService");
const { extractRoles } = require("./roleService");

exports.translateDish = async (dish, fromCuisine, toCuisine) => {

  // Step 1: Fetch original recipe
  const recipeData = await getRecipeByTitle(dish);

  console.log("Recipe Data:", JSON.stringify(recipeData, null, 2));

  // Step 2: Extract ingredient roles
  const roles = extractRoles(recipeData);

  // Step 3: Build response (basic version for now)

  return {
    originalDish: dish,
    fromCuisine,
    toCuisine,
    translatedDish: `${dish} in ${toCuisine} style`,
    ingredients: roles
  };
};
