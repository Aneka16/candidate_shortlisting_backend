const Recipe = require("../models/Recipe");

const translateDish = async (req, res) => {
  try {
    const { dish, fromCuisine, toCuisine } = req.body;

    const recipes = await Recipe.find({
      Continent: { $regex: toCuisine, $options: "i" }
    }).limit(5);

    res.json({
      originalDish: dish,
      fromCuisine,
      toCuisine,
      suggestions: recipes
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { translateDish };
