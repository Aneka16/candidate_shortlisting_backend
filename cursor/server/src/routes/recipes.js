import express from 'express';
import SavedRecipe from '../models/SavedRecipe.js';
import { authRequired } from '../middleware/auth.js';

const router = express.Router();

// Save a translated recipe for the authenticated user.
router.post('/', authRequired, async (req, res) => {
  try {
    const payload = req.body;
    const doc = await SavedRecipe.create({
      ...payload,
      owner: req.user.id,
    });
    return res.status(201).json(doc);
  } catch (err) {
    console.error('Save recipe failed', err);
    return res.status(500).json({ message: 'Failed to save recipe' });
  }
});

// List saved recipes for the authenticated user.
router.get('/', authRequired, async (req, res) => {
  try {
    const items = await SavedRecipe.find({ owner: req.user.id })
      .sort({ createdAt: -1 })
      .lean();
    return res.json(items);
  } catch (err) {
    console.error('Fetch recipes failed', err);
    return res.status(500).json({ message: 'Failed to fetch recipes' });
  }
});

export default router;

