import { motion } from 'framer-motion';

export default function SimilarityMeter({ label, value }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value || 0)));
  const hue = 20 + (clamped / 100) * 40; // warm gradient

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{label}</span>
        <span className="font-semibold text-slate-100">{clamped}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          style={{
            background: `linear-gradient(90deg, hsl(${hue},90%,60%), #f97316)`,
          }}
          className="h-full rounded-full shadow-[0_0_12px_rgba(248,113,22,0.6)]"
        />
      </div>
    </div>
  );
}

