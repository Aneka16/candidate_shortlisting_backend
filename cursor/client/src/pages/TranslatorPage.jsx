import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import jsPDF from 'jspdf';
import api from '../api/client.js';
import SimilarityMeter from '../components/SimilarityMeter.jsx';
import ConfidenceDonut from '../components/ConfidenceDonut.jsx';

function groupByRole(structure) {
  const groups = {};
  for (const item of structure || []) {
    if (!groups[item.role]) groups[item.role] = [];
    groups[item.role].push(item.ingredient);
  }
  return groups;
}

function fingerprintToRadarData(fp) {
  const categories = fp?.categories || {};
  return Object.entries(categories).map(([name, value]) => ({
    category: name,
    value: Math.round((value || 0) * 100),
  }));
}

export default function TranslatorPage() {
  const navigate = useNavigate();
  const [dishName, setDishName] = useState('');
  const [originalCuisine, setOriginalCuisine] = useState('');
  const [targetCuisine, setTargetCuisine] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('flavorshift_token');
    localStorage.removeItem('flavorshift_user');
    navigate('/auth/login', { replace: true });
  };

  async function handleTranslate(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/translate', {
        dishName,
        originalCuisine: originalCuisine || undefined,
        targetCuisine: targetCuisine || undefined,
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Translation failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!result) return;
    try {
      await api.post('/recipes', result);
    } catch (err) {
      console.error('Save failed', err);
    }
  }

  function exportPdf() {
    if (!result) return;
    const doc = new jsPDF();
    let y = 12;
    doc.setFontSize(14);
    doc.text('FlavorShift Translation Report', 14, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(`Translated Dish: ${result.translatedDishName}`, 14, y);
    y += 6;
    doc.text(
      `From ${result.originalCuisine} → ${result.targetCuisine}`,
      14,
      y
    );
    y += 8;
    doc.text('Substitutions:', 14, y);
    y += 6;
    (result.substitutions || []).forEach((s) => {
      doc.text(
        `${s.originalIngredient} → ${s.replacedWith} [${s.role}] (${s.similarityScore *
          100}% similarity, ${s.compoundOverlapPercentage}% overlap)`,
        16,
        y
      );
      y += 5;
      if (y > 270) {
        doc.addPage();
        y = 12;
      }
    });
    doc.save('flavorshift-translation.pdf');
  }

  const originalGroups = groupByRole(result?.originalStructure);
  const translatedGroups = groupByRole(result?.translatedStructure);
  const radarData = fingerprintToRadarData(result?.cuisineFingerprint);

  return (
    <div className="min-h-screen bg-slate-950/95 text-slate-50">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(248,113,22,0.18),_transparent_50%),radial-gradient(circle_at_bottom,_rgba(248,250,252,0.04),_transparent_55%)]" />
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-300 text-lg font-bold text-slate-950 shadow-lg shadow-orange-900/40">
              F
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">FlavorShift</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                  Live Lab
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Chemistry-aware cuisine translation • Foodoscope RecipeDB + FlavorDB
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={exportPdf}
              disabled={!result}
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-200 shadow-sm shadow-slate-900/40 transition hover:border-orange-400 hover:text-orange-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Export Report
            </button>
            <button
              onClick={handleLogout}
              className="rounded-xl bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-slate-800 hover:text-orange-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-10 pt-6">
        <section className="mb-5">
          <form
            onSubmit={handleTranslate}
            className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-xl shadow-slate-950/80 backdrop-blur-xl md:flex-row md:items-end"
          >
            <div className="flex-1">
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Dish Name
              </label>
              <input
                type="text"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-orange-400 focus:bg-slate-900 focus:ring-2 focus:ring-orange-500/40"
                placeholder="e.g. Spaghetti Carbonara"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Original Cuisine
              </label>
              <input
                type="text"
                value={originalCuisine}
                onChange={(e) => setOriginalCuisine(e.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-orange-400 focus:bg-slate-900 focus:ring-2 focus:ring-orange-500/40"
                placeholder="e.g. Italian"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Target Cuisine
              </label>
              <input
                type="text"
                value={targetCuisine}
                onChange={(e) => setTargetCuisine(e.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-orange-400 focus:bg-slate-900 focus:ring-2 focus:ring-orange-500/40"
                placeholder="e.g. Japanese"
              />
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="submit"
                disabled={loading || !dishName}
                className="mt-1 flex items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-900/40 transition hover:from-orange-400 hover:to-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Translating molecular profile…' : 'Translate Dish'}
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!result}
                className="text-xs text-slate-400 hover:text-orange-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save this translation
              </button>
            </div>
          </form>
          {error && (
            <p className="mt-2 text-xs text-red-300">
              {error}
            </p>
          )}
        </section>

        {/* Cards */}
        <section className="grid gap-4 md:grid-cols-2">
          {/* CARD 1 – Original Dish Structure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-lg shadow-slate-950/80"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-orange-500/5 via-slate-900/40 to-amber-400/5" />
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-50">
                  Original Dish Structure
                </h2>
                <p className="text-xs text-slate-400">
                  Cuisine:{' '}
                  <span className="font-medium text-slate-100">
                    {result?.originalCuisine || originalCuisine || '—'}
                  </span>
                </p>
              </div>
            </div>
            {!result && (
              <div className="mt-4 space-y-2 text-xs text-slate-500">
                <div className="h-3 w-2/3 animate-pulse rounded-full bg-slate-800/60" />
                <div className="h-3 w-1/2 animate-pulse rounded-full bg-slate-800/60" />
                <div className="h-3 w-3/4 animate-pulse rounded-full bg-slate-800/60" />
              </div>
            )}
            {result && (
              <div className="mt-3 space-y-3 text-xs">
                {Object.entries(originalGroups).map(([role, ingredients]) => (
                  <div key={role}>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-300">
                      {role}
                    </p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {ingredients.map((ing) => (
                        <li
                          key={ing}
                          className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 text-[11px] text-slate-100"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* CARD 2 – Translated Dish */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-lg shadow-slate-950/80"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-500/5 via-slate-900/40 to-sky-400/5" />
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-50">
                  Translated Dish
                </h2>
                <p className="text-xs text-slate-400">
                  Target cuisine:{' '}
                  <span className="font-medium text-slate-100">
                    {result?.targetCuisine || targetCuisine || '—'}
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold text-orange-300">
                  {result?.translatedDishName || 'Awaiting translation…'}
                </p>
              </div>
            </div>
            {!result && (
              <div className="mt-4 space-y-2 text-xs text-slate-500">
                <div className="h-3 w-3/4 animate-pulse rounded-full bg-slate-800/60" />
                <div className="h-3 w-2/3 animate-pulse rounded-full bg-slate-800/60" />
                <div className="h-3 w-1/3 animate-pulse rounded-full bg-slate-800/60" />
              </div>
            )}
            {result && (
              <>
                <div className="mt-3 space-y-3 text-xs">
                  {Object.entries(translatedGroups).map(([role, ingredients]) => (
                    <div key={role}>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                        {role}
                      </p>
                      <ul className="mt-1 flex flex-wrap gap-1.5">
                        {ingredients.map((ing) => (
                          <li
                            key={ing}
                            className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 text-[11px] text-slate-100"
                          >
                            {ing}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-slate-800/80 pt-2">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Instructions
                  </p>
                  <ol className="space-y-1.5 text-[11px] text-slate-300">
                    {(result.instructions || []).map((step, idx) => (
                      <li key={idx}>
                        <span className="mr-1 text-slate-500">{idx + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            )}
          </motion.div>

          {/* CARD 3 – Ingredient Replacement Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative col-span-1 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-lg shadow-slate-950/80 md:col-span-2"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-orange-500/5 via-slate-900/40 to-rose-400/5" />
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-50">
                  Ingredient Replacement Breakdown
                </h2>
                <p className="text-xs text-slate-400">
                  Chemistry-aware mapping with similarity and compound overlap.
                </p>
              </div>
            </div>
            {!result && (
              <div className="mt-2 h-24 animate-pulse rounded-2xl bg-slate-900/60" />
            )}
            {result && (
              <div className="overflow-auto rounded-2xl border border-slate-800/80 bg-slate-950/80">
                <table className="min-w-full text-left text-[11px]">
                  <thead className="bg-slate-900/80 text-slate-400">
                    <tr>
                      <th className="px-3 py-2 font-medium">Original</th>
                      <th className="px-3 py-2 font-medium">Replaced With</th>
                      <th className="px-3 py-2 font-medium">Role</th>
                      <th className="px-3 py-2 font-medium">Similarity %</th>
                      <th className="px-3 py-2 font-medium">Compound Overlap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(result.substitutions || []).map((s, idx) => (
                      <tr
                        key={`${s.originalIngredient}-${idx}`}
                        className="border-t border-slate-800/80 align-top hover:bg-slate-900/80"
                      >
                        <td className="px-3 py-2 text-slate-100">
                          {s.originalIngredient}
                        </td>
                        <td className="px-3 py-2 text-emerald-300">
                          {s.replacedWith}
                        </td>
                        <td className="px-3 py-2 text-slate-200">{s.role}</td>
                        <td className="px-3 py-2 text-slate-100">
                          {Math.round((s.similarityScore || 0) * 100)}%
                        </td>
                        <td className="px-3 py-2">
                          <div className="text-[11px] text-slate-200">
                            {Math.round(s.compoundOverlapPercentage || 0)}%{' '}
                            <span className="text-slate-500">
                              ({(s.sharedCompounds || []).slice(0, 3).join(', ') ||
                                'overlapping savory volatiles'}
                              )
                            </span>
                          </div>
                          <div className="mt-1 text-[10px] text-slate-400">
                            {s.explanation}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>

          {/* CARD 4 – Why This Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-lg shadow-slate-950/80"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/5 via-slate-900/40 to-emerald-400/5" />
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-50">
                  Why This Works
                </h2>
                <p className="text-xs text-slate-400">
                  Structural preservation, cuisine fingerprint, and compound overlap.
                </p>
              </div>
            </div>
            {!result && (
              <div className="mt-2 grid grid-cols-2 gap-3">
                <div className="h-24 animate-pulse rounded-2xl bg-slate-900/60" />
                <div className="h-24 animate-pulse rounded-2xl bg-slate-900/60" />
              </div>
            )}
            {result && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <SimilarityMeter
                    label="Structural Preservation"
                    value={(result.structuralSimilarityScore || 0) * 100}
                  />
                  <SimilarityMeter
                    label="Mean Molecular Similarity"
                    value={
                      (result.substitutions || []).reduce(
                        (sum, s) => sum + (s.similarityScore || 0),
                        0
                      ) /
                      ((result.substitutions || []).length || 1) *
                      100
                    }
                  />
                  <SimilarityMeter
                    label="Compound Overlap (Avg.)"
                    value={
                      (result.substitutions || []).reduce(
                        (sum, s) => sum + (s.compoundOverlapPercentage || 0),
                        0
                      ) / ((result.substitutions || []).length || 1)
                    }
                  />
                  <p className="text-[11px] text-slate-400">
                    The engine preserves culinary identity by matching structural roles
                    (aromatics, fats, umami, acids, texture, garnish) while maximizing
                    shared flavor molecules from FlavorDB.
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-3">
                  <div className="h-40 w-full rounded-2xl border border-slate-800/80 bg-slate-950/80 px-2 py-2">
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Cuisine Fingerprint
                    </p>
                    <div className="h-32 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData}>
                          <PolarGrid stroke="#1f2937" />
                          <PolarAngleAxis
                            dataKey="category"
                            tick={{ fill: '#9ca3af', fontSize: 9 }}
                          />
                          <Radar
                            name="Cuisine"
                            dataKey="value"
                            stroke="#f97316"
                            strokeWidth={2}
                            fill="#f97316"
                            fillOpacity={0.35}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <ConfidenceDonut value={result.overallConfidenceScore} />
                </div>
              </div>
            )}
          </motion.div>
        </section>
      </main>
    </div>
  );
}

