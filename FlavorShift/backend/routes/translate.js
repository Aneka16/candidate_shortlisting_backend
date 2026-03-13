const express = require("express");
const router = express.Router();
const { translateRecipe } = require("../controllers/translationController");

router.post("/", translateRecipe);

module.exports = router;
