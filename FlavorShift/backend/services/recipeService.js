const axios = require("axios");

const BASE_URL = process.env.RECIPE_API_URL;

exports.getRecipeByTitle = async (title) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/recipe-bytitle/recipeByTitle`,
      {
        params: { title },
        headers: {
          Authorization: `Bearer ${process.env.RECIPE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data;

  } catch (error) {
    console.log("Recipe API Error:");
    console.log(error.response?.data || error.message);
    throw error;
  }
};
