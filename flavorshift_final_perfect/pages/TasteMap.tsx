import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from 'recharts';

const CUISINE_PROFILES: Record<string, { name: string; color: string; img?: string; sweet: number; sour: number; salty: number; bitter: number; umami: number; spicy: number; dishes: string[] }> = {
  Indian: {
    name: 'Indian',
    color: '#FFC857',
    img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=400',
    sweet: 4, sour: 5, salty: 6, bitter: 3, umami: 7, spicy: 9,
    dishes: ['Biryani', 'Butter Chicken', 'Masala Dosa', 'Chole', 'Dal', 'Tandoori'],
  },
  Italian: {
    name: 'Italian',
    color: '#22c55e',
    img: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&q=80&w=400',
    sweet: 3, sour: 4, salty: 6, bitter: 4, umami: 8, spicy: 2,
    dishes: ['Risotto', 'Pasta Carbonara', 'Margherita', 'Osso Buco', 'Tiramisu'],
  },
  Mexican: {
    name: 'Mexican',
    color: '#ef4444',
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400',
    sweet: 5, sour: 6, salty: 6, bitter: 2, umami: 6, spicy: 8,
    dishes: ['Tacos', 'Mole', 'Guacamole', 'Enchiladas', 'Chilaquiles'],
  },
  Japanese: {
    name: 'Japanese',
    color: '#b91c1c',
    img: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&q=80&w=400',
    sweet: 4, sour: 5, salty: 7, bitter: 5, umami: 9, spicy: 2,
    dishes: ['Sushi', 'Ramen', 'Tempura', 'Miso Soup', 'Tonkatsu'],
  },
  Thai: {
    name: 'Thai',
    color: '#f59e0b',
    img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=400',
    sweet: 7, sour: 8, salty: 5, bitter: 3, umami: 6, spicy: 9,
    dishes: ['Pad Thai', 'Tom Yum', 'Green Curry', 'Som Tam', 'Massaman'],
  },
  French: {
    name: 'French',
    color: '#3b82f6',
    img: 'https://images.unsplash.com/photo-1608855238293-a8853e7f7c98?auto=format&fit=crop&q=80&w=400',
    sweet: 5, sour: 4, salty: 6, bitter: 5, umami: 8, spicy: 1,
    dishes: ['Coq au Vin', 'Croissant', 'Ratatouille', 'Bouillabaisse', 'Crème Brûlée'],
  },
  Chinese: {
    name: 'Chinese',
    color: '#dc2626',
    img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=400',
    sweet: 5, sour: 5, salty: 7, bitter: 4, umami: 9, spicy: 6,
    dishes: ['Kung Pao', 'Dim Sum', 'Fried Rice', 'Mapo Tofu', 'Peking Duck'],
  },
  Mediterranean: {
    name: 'Mediterranean',
    color: '#0ea5e9',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400',
    sweet: 4, sour: 6, salty: 6, bitter: 5, umami: 6, spicy: 3,
    dishes: ['Falafel', 'Hummus', 'Greek Salad', 'Tzatziki', 'Grilled Fish'],
  },
  Turkish: {
    name: 'Turkish',
    color: '#eab308',
    img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=400',
    sweet: 5, sour: 4, salty: 6, bitter: 4, umami: 7, spicy: 5,
    dishes: ['Kebab', 'Baklava', 'Meze', 'Lahmacun', 'Menemen'],
  },
  Korean: {
    name: 'Korean',
    color: '#f97316',
    img: 'https://images.unsplash.com/photo-1534422295191-8b55b6c1c7b3?auto=format&fit=crop&q=80&w=400',
    sweet: 4, sour: 5, salty: 7, bitter: 4, umami: 8, spicy: 8,
    dishes: ['Bibimbap', 'Kimchi', 'Bulgogi', 'Tteokbokki', 'Japchae'],
  },
};

const TASTE_FILTERS = ['All', 'Sweet', 'Sour', 'Salty', 'Bitter', 'Umami', 'Spicy'] as const;

const TasteMap: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [tasteFilter, setTasteFilter] = useState<string>('All');

  const profiles = Object.entries(CUISINE_PROFILES).filter(([, p]) => {
    if (tasteFilter === 'All') return true;
    const key = tasteFilter.toLowerCase() as keyof typeof p;
    if (key in p && typeof (p as Record<string, number>)[key] === 'number') {
      return (p as Record<string, number>)[key] >= 6;
    }
    return true;
  });

  const active = selected ? CUISINE_PROFILES[selected] : null;
  const radarData = active
    ? [
        { subject: 'Sweet', value: active.sweet },
        { subject: 'Sour', value: active.sour },
        { subject: 'Salty', value: active.salty },
        { subject: 'Bitter', value: active.bitter },
        { subject: 'Umami', value: active.umami },
        { subject: 'Spicy', value: active.spicy },
      ]
    : [];

  return (
    <div className="flex-1 overflow-y-auto px-6 py-12 scroll-smooth bg-texture">
      <div className="max-w-6xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-white/5 pb-8"
        >
          <h1 className="text-4xl font-black tracking-tighter mb-2 font-serif text-white">
            Taste Map
          </h1>
          <p className="text-[#FFC857] font-accent text-2xl">
            Explore cuisines by flavor profile — click a region to see its fingerprint
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.05 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {TASTE_FILTERS.map((t) => (
            <button
              key={t}
              onClick={() => setTasteFilter(t)}
              className={`px-5 py-2.5 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
                tasteFilter === t
                  ? 'spice-gradient text-white'
                  : 'bg-white/5 text-gray-400 hover:text-[#FFF3E0] border border-white/10'
              }`}
            >
              {t}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {profiles.map(([key, p]) => (
              <motion.button
                key={key}
                layout
                onClick={() => setSelected(selected === key ? null : key)}
                className={`relative aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all ${
                  selected === key ? 'border-[#FFC857] shadow-[0_0_30px_rgba(255,200,87,0.3)]' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover brightness-75 hover:brightness-90 transition-all"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end p-4">
                  <span className="font-black text-white text-lg">{p.name}</span>
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={selected}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="recipe-card p-8 rounded-[40px] border border-white/5 h-fit"
              >
                <h3 className="text-2xl font-black text-[#FFC857] mb-6 font-serif">{active.name} profile</h3>
                <div className="h-[280px] mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid stroke="#333" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#FFC857', fontSize: 11, fontWeight: 800 }} />
                      <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
                      <Radar name="Taste" dataKey="value" stroke={active.color} fill={active.color} fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">Signature dishes</p>
                <div className="flex flex-wrap gap-2">
                  {active.dishes.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-[#FFF3E0]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="recipe-card p-8 rounded-[40px] border border-white/5 border-dashed h-fit flex flex-col items-center justify-center text-center min-h-[320px]"
              >
                <span className="text-5xl mb-4 opacity-50">🌍</span>
                <p className="text-gray-500 font-medium">Click a cuisine to see its flavor fingerprint and dishes.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TasteMap;
