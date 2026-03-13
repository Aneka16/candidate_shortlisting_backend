import express from 'express';
import { translateDish } from '../services/translationEngine.js';

const router = express.Router();

// POST /api/translate
router.post('/', async (req, res) => {
  try {
    const { dishName, originalCuisine, targetCuisine } = req.body;

    if (!dishName) {
      return res.status(400).json({ message: 'dishName is required' });
    }

    const result = await translateDish({ dishName, originalCuisine, targetCuisine });
    return res.json(result);
  } catch (err) {
    console.error('Translation failed', err?.response?.data || err.message);
    return res.status(500).json({ message: 'Translation failed', detail: err.message });
  }
});

export default router;

