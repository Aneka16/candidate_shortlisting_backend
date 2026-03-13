import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { TranslationResult } from '../types';

const SAVED_KEY = 'flavorshift_saved_translations';
const INGREDIENTS_KEY = 'flavorshift_pantry_ingredients';

export interface SavedTranslation extends TranslationResult {
  _dish: string;
  _from: string;
  _to: string;
  _savedAt: number;
}

function getSaved(): SavedTranslation[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveList(list: SavedTranslation[]) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(list));
}

function getIngredients(): string[] {
  try {
    const raw = localStorage.getItem(INGREDIENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveIngredients(list: string[]) {
  localStorage.setItem(INGREDIENTS_KEY, JSON.stringify(list));
}

export function saveTranslationToPantry(result: TranslationResult, dish: string, from: string, to: string): void {
  const list = getSaved();
  list.unshift({
    ...result,
    _dish: dish,
    _from: from,
    _to: to,
    _savedAt: Date.now(),
  });
  saveList(list.slice(0, 50));
}

const MyPantry: React.FC = () => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState<SavedTranslation[]>([]);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [newIngredient, setNewIngredient] = useState('');

  useEffect(() => {
    setSaved(getSaved());
    setIngredients(getIngredients());
  }, []);

  const removeSaved = (at: number) => {
    const next = saved.filter((_, i) => i !== at);
    setSaved(next);
    saveList(next);
  };

  const addIngredient = () => {
    const t = newIngredient.trim();
    if (!t || ingredients.includes(t)) return;
    const next = [...ingredients, t];
    setIngredients(next);
    saveIngredients(next);
    setNewIngredient('');
  };

  const removeIngredient = (item: string) => {
    const next = ingredients.filter((x) => x !== item);
    setIngredients(next);
    saveIngredients(next);
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-12 scroll-smooth bg-texture">
      <div className="max-w-5xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-white/5 pb-8"
        >
          <h1 className="text-4xl font-black tracking-tighter mb-2 font-serif text-white">
            My Pantry
          </h1>
          <p className="text-[#FFC857] font-accent text-2xl">
            Saved translations & ingredients at hand
          </p>
        </motion.header>

        {/* Pantry ingredients */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="recipe-card p-8 rounded-[40px] border border-white/5 mb-10"
        >
          <h2 className="text-lg font-black text-[#FFF3E0] mb-4">Pantry ingredients</h2>
          <p className="text-gray-500 text-sm mb-6">Add ingredients you have — use them when translating.</p>
          <div className="flex flex-wrap gap-3 mb-6">
            <input
              value={newIngredient}
              onChange={(e) => setNewIngredient(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addIngredient()}
              placeholder="e.g. garlic, olive oil"
              className="flex-1 min-w-[200px] bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-[#FFF3E0] focus:outline-none focus:border-[#FF7A00] placeholder:text-gray-600"
            />
            <button
              onClick={addIngredient}
              className="px-6 py-3 spice-gradient rounded-xl font-black text-sm text-white hover:opacity-90 transition-opacity"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence mode="popLayout">
              {ingredients.map((item) => (
                <motion.span
                  key={item}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-[#FFF3E0]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeIngredient(item)}
                    className="text-gray-400 hover:text-red-400 transition-colors"
                    aria-label="Remove"
                  >
                    ×
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>
            {ingredients.length === 0 && (
              <span className="text-gray-600 text-sm">No ingredients yet. Add some above.</span>
            )}
          </div>
        </motion.section>

        {/* Saved translations */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="recipe-card p-8 rounded-[40px] border border-white/5"
        >
          <h2 className="text-lg font-black text-[#FFF3E0] mb-4">Saved translations</h2>
          <p className="text-gray-500 text-sm mb-6">Translations you archived from the Culinary Hub.</p>
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {saved.length === 0 ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-gray-500 py-8 text-center"
                >
                  No saved translations. Translate a dish on the Culinary Hub and click &quot;Save to My Pantry&quot;.
                </motion.p>
              ) : (
                saved.map((s, i) => (
                  <motion.div
                    key={s._savedAt + i}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-black/30 border border-white/5 hover:border-[#FFC857]/20 transition-colors"
                  >
                    <div>
                      <p className="font-black text-[#FFF3E0] text-lg">
                        {s._dish} <span className="text-gray-500 font-normal text-sm">→</span> {s.translatedDishName}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {s._from} → {s._to} · {new Date(s._savedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('/dashboard')}
                        className="px-4 py-2 rounded-xl border border-[#FFC857]/40 text-[#FFC857] text-sm font-bold hover:bg-[#FFC857]/10 transition-all"
                      >
                        Open in Hub
                      </button>
                      <button
                        onClick={() => removeSaved(i)}
                        className="px-4 py-2 rounded-xl border border-red-500/40 text-red-400 text-sm font-bold hover:bg-red-500/10 transition-all"
                      >
                        Remove
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default MyPantry;
