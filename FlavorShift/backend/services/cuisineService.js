const axios = require("axios");

const BASE_URL = process.env.RECIPE_API_URL;

exports.getCuisineRecipes = async (cuisine) => {
  const res = await axios.get(
    `${BASE_URL}/recipes_cuisine/cuisine/${cuisine}`
  );
  return res.data;
};
