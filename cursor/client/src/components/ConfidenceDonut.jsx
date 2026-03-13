import { useEffect, useState } from 'react';

export default function ConfidenceDonut({ value }) {
  const [animated, setAnimated] = useState(0);
  const target = Math.max(0, Math.min(100, Math.round(value || 0)));
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    let frame;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimated(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width="120" height="120" className="-rotate-90">
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="rgba(15,23,42,0.7)"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="url(#grad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          fill="none"
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
        </defs>
      </svg>
      <div className="-mt-20 text-center">
        <div className="text-2xl font-semibold text-slate-50">
          {Math.round(animated)}%
        </div>
        <div className="text-xs uppercase tracking-wide text-slate-400">
          Overall Confidence
        </div>
      </div>
    </div>
  );
}

