import express from "express";
import axios from "axios";
import { getCuisineReplacement } from "../utils/cuisineMap.js";

const router = express.Router();

const BASE_URL = "https://api.foodoscope.com";
const API_KEY = process.env.FOODOSCOPE_KEY;

router.post("/translate", async (req, res) => {
  try {
    const { dishName, targetCuisine } = req.body;

    // 1️⃣ Fetch Recipe
    const recipeResponse = await axios.get(
      `${BASE_URL}/recipe2-api/recipes-by-title`,
      {
        params: { title: dishName },
        headers: { Authorization: `Bearer ${API_KEY}` }
      }
    );

    const recipe = recipeResponse.data[0];

    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    const ingredients = recipe.ingredients;

    // 2️⃣ Fetch FlavorDB data for each ingredient
    const flavorAnalysis = [];

    for (let ingredient of ingredients) {
      try {
        const flavorResponse = await axios.get(
          `${BASE_URL}/flavordb/entities-by-readable-name`,
          {
            params: { name: ingredient },
            headers: { Authorization: `Bearer ${API_KEY}` }
          }
        );

        flavorAnalysis.push({
          ingredient,
          flavorData: flavorResponse.data
        });

      } catch (err) {
        flavorAnalysis.push({
          ingredient,
          flavorData: "No data found"
        });
      }
    }

    // 3️⃣ Create Translated Ingredients
    const translatedIngredients = ingredients.map(i => ({
      original: i,
      replacedWith: getCuisineReplacement(i, targetCuisine)
    }));

    res.json({
      originalRecipe: recipe,
      flavorAnalysis,
      translatedCuisine: targetCuisine,
      translatedIngredients
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Translation failed" });
  }
});

export default router;
