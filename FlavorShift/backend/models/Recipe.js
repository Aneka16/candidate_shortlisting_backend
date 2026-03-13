const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  Recipe_title: String,
  Calories: String,
  cook_time: String,
  prep_time: String,
  servings: String,
  total_time: String,
  Region: String,
  Continent: String
});

module.exports = mongoose.model("Recipe", recipeSchema);
