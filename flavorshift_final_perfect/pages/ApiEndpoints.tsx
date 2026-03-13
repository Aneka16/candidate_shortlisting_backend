import React from 'react';
import { motion } from 'framer-motion';
import {
  FOODOscope_API_BASE,
  FOODOscope_ENDPOINTS,
} from '../services/foodoscopeService';
import { FLAVORDB_API_BASE, FLAVORDB_ENDPOINTS } from '../services/flavorDbService';
import { RECIPEDB_API_BASE, RECIPEDB_ENDPOINTS } from '../services/recipeDbService';
import {
  FLAVORDB_USED_ENDPOINTS,
  RECIPEDB_USED_ENDPOINTS,
  type UsedEndpoint,
} from '../services/usedEndpoints';

const EndpointList: React.FC<{
  title: string;
  base: string;
  endpoints: readonly string[];
  accentColor?: string;
}> = ({ title, base, endpoints, accentColor = 'text-[#FFC857]' }) => (
  <div className="recipe-card p-10 rounded-[40px] border border-white/5">
    <h3 className={`text-xl font-black mb-2 font-serif ${accentColor}`}>{title}</h3>
    <p className="text-gray-500 text-sm mb-6 font-mono break-all">{base}</p>
    <ul className="space-y-2">
      {endpoints.map((ep, i) => (
        <li key={i} className="font-mono text-sm text-[#FFF3E0]/90 bg-black/20 px-4 py-2 rounded-xl border border-white/5">
          /{ep}
        </li>
      ))}
    </ul>
  </div>
);

const UsedEndpointCard: React.FC<{
  endpoint: UsedEndpoint;
  apiName: string;
  accentColor: string;
  index: number;
}> = ({ endpoint, apiName, accentColor, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
    className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-2xl bg-black/30 border border-white/10 hover:border-white/20 transition-all"
  >
    <code className={`font-mono text-sm font-bold ${accentColor} shrink-0`}>
      {endpoint.path}
    </code>
    <span className="text-gray-400 hidden sm:inline">→</span>
    <p className="text-[#FFF3E0]/90 text-sm flex-1">{endpoint.where}</p>
    {endpoint.description && (
      <span className="text-[10px] uppercase tracking-widest text-gray-500 shrink-0">
        {endpoint.description}
      </span>
    )}
  </motion.div>
);

const ApiEndpoints: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-12 scroll-smooth bg-texture">
      <div className="max-w-6xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-white/5 pb-8"
        >
          <h1 className="text-5xl font-black tracking-tighter mb-2 font-serif text-white">
            API Endpoints Used
          </h1>
          <p className="text-[#FFC857] font-accent text-3xl">
            FlavorShift integrates FlavorDB & RecipeDB — here’s exactly what we use
          </p>
        </motion.header>

        {/* Hero: Endpoints we use (FlavorDB & RecipeDB) — for judges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFC857]/50" />
            <h2 className="text-2xl font-black uppercase tracking-widest text-[#FFC857]">
              Endpoints we use in the app
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFC857]/50" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="recipe-card p-8 rounded-[40px] border-2 border-[#FFC857]/30"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🧪</span>
                <div>
                  <h3 className="text-xl font-black text-[#FFC857] font-serif">FlavorDB</h3>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">
                    {FLAVORDB_API_BASE}
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6">
                These FlavorDB endpoints power flavor pairings, molecular data, and entity lookups across the app.
              </p>
              <div className="space-y-3">
                {FLAVORDB_USED_ENDPOINTS.map((ep, i) => (
                  <UsedEndpointCard
                    key={ep.path}
                    endpoint={ep}
                    apiName="FlavorDB"
                    accentColor="text-[#FFC857]"
                    index={i}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="recipe-card p-8 rounded-[40px] border-2 border-[#B22222]/40"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🍲</span>
                <div>
                  <h3 className="text-xl font-black text-[#B22222] font-serif">RecipeDB</h3>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">
                    {RECIPEDB_API_BASE}
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6">
                These RecipeDB endpoints power recipe of the day, nutrition, instructions, and meal planning.
              </p>
              <div className="space-y-3">
                {RECIPEDB_USED_ENDPOINTS.map((ep, i) => (
                  <UsedEndpointCard
                    key={ep.path}
                    endpoint={ep}
                    apiName="RecipeDB"
                    accentColor="text-[#B22222]"
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 p-8 rounded-[30px] bg-[#B22222]/10 border border-[#B22222]/20"
        >
          <p className="text-[#FFF3E0] font-medium leading-relaxed">
            This application uses <strong className="text-[#FFC857]">Foodoscope</strong>,{' '}
            <strong className="text-[#FFC857]">FlavorDB</strong>, and{' '}
            <strong className="text-[#FFC857]">RecipeDB</strong> APIs. Above: the specific FlavorDB and RecipeDB endpoints we call in the app. Below: full endpoint reference.
          </p>
        </motion.section>

        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-lg font-black uppercase tracking-widest text-gray-500">
            Full endpoint reference
          </h2>
          <div className="h-px flex-1 bg-white/5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <EndpointList
              title="Foodoscope API"
              base={FOODOscope_API_BASE}
              endpoints={[...FOODOscope_ENDPOINTS]}
              accentColor="text-[#FF7A00]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <EndpointList
              title="FlavorDB API"
              base={FLAVORDB_API_BASE}
              endpoints={[...FLAVORDB_ENDPOINTS]}
              accentColor="text-[#FFC857]"
            />
            <p className="mt-3 text-gray-500 text-xs">
              Postman collection: Property, More Property, Molecule, Entity, Food Pairing. Auth: Bearer token.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <EndpointList
              title="RecipeDB API"
              base={RECIPEDB_API_BASE}
              endpoints={[...RECIPEDB_ENDPOINTS]}
              accentColor="text-[#B22222]"
            />
          </motion.div>
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center text-gray-500 text-sm"
        >
          <p>API keys and base URLs are configured via environment variables.</p>
        </motion.footer>
      </div>
    </div>
  );
};

export default ApiEndpoints;
