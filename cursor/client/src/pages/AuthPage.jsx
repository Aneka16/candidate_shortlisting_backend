import { useState } from 'react';
import { Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/client.js';

function AuthForm({ mode }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isSignup = mode === 'signup';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isSignup ? '/auth/signup' : '/auth/login';
      const payload = isSignup ? { email, password, name } : { email, password };
      const { data } = await api.post(endpoint, payload);
      localStorage.setItem('flavorshift_token', data.token);
      localStorage.setItem('flavorshift_user', JSON.stringify(data.user));
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-orange-900/20 backdrop-blur-xl"
    >
      <div className="mb-6 text-center">
        <p className="text-sm tracking-[0.3em] text-orange-400 uppercase">
          Foodoscope Hackathon
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-50">
          {isSignup ? 'Create your FlavorShift lab' : 'Welcome back to FlavorShift'}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Chemistry-aware ingredient translation powered by RecipeDB &amp; FlavorDB.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-orange-400 focus:bg-slate-900 focus:ring-2 focus:ring-orange-500/40"
              placeholder="Chef, Researcher, or Hacker name"
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-orange-400 focus:bg-slate-900 focus:ring-2 focus:ring-orange-500/40"
            placeholder="you@lab.ai"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-orange-400 focus:bg-slate-900 focus:ring-2 focus:ring-orange-500/40"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p className="rounded-2xl border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-900/40 transition hover:from-orange-400 hover:to-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Securing your lab…' : isSignup ? 'Create account' : 'Sign in'}
        </button>

        <p className="mt-2 text-center text-xs text-slate-400">
          {isSignup ? (
            <>
              Already running experiments?{' '}
              <Link
                to="/auth/login"
                className="font-medium text-orange-400 hover:text-orange-300"
              >
                Log in
              </Link>
            </>
          ) : (
            <>
              New to FlavorShift?{' '}
              <Link
                to="/auth/signup"
                className="font-medium text-orange-400 hover:text-orange-300"
              >
                Create an account
              </Link>
            </>
          )}
        </p>
      </form>
    </motion.div>
  );
}

export default function AuthPage() {
  const token = localStorage.getItem('flavorshift_token');
  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#1f2937_0,_#020617_55%,_#000_100%)] px-4">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.2),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(249,115,22,0.25),_transparent_55%)]" />
      <div className="absolute inset-x-0 top-0 flex justify-center pt-8">
        <div className="rounded-full border border-orange-500/30 bg-slate-900/70 px-4 py-1 text-xs text-slate-200 shadow-lg shadow-orange-900/40 backdrop-blur-xl">
          FlavorShift • Molecular Cuisine Translator
        </div>
      </div>
      <Routes>
        <Route path="login" element={<AuthForm mode="login" />} />
        <Route path="signup" element={<AuthForm mode="signup" />} />
        <Route path="*" element={<Navigate to="login" replace />} />
      </Routes>
    </div>
  );
}

