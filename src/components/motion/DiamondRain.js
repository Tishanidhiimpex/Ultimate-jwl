import { useEffect, useMemo, useState } from 'react';

// A short shower of small gold diamonds and four-point stars falling over the whole screen,
// for happy moments (order placed). Plays once, then removes itself.
const DIAMOND = 'M6 4h12l3 5-9 11L3 9z M3 9h18 M9 4l3 16 3-16';
const STAR = 'M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z';

export default function DiamondRain({ count = 46, duration = 6500 }) {
  const [on, setOn] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        star: i % 3 === 0,
        left: Math.random() * 100,
        size: 8 + Math.random() * 16,
        delay: Math.random() * 1800,
        fall: 2600 + Math.random() * 2400,
        spin: (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360),
        sway: (Math.random() - 0.5) * 120,
        alpha: 0.55 + Math.random() * 0.45,
      })),
    [count]
  );

  useEffect(() => {
    if (!on) return undefined;
    const t = setTimeout(() => setOn(false), duration);
    return () => clearTimeout(t);
  }, [on, duration]);

  if (!on) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="diamond-fall absolute top-0"
          style={{
            left: `${p.left}%`,
            '--sway': `${p.sway}px`,
            '--spin': `${p.spin}deg`,
            animationDuration: `${p.fall}ms`,
            animationDelay: `${p.delay}ms`,
            opacity: p.alpha,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width={p.size}
            height={p.size}
            fill={p.star ? '#f3e2b8' : 'rgba(230,207,156,0.18)'}
            stroke={p.star ? 'none' : '#e6cf9c'}
            strokeWidth="1.3"
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 6px rgba(230,207,156,0.7))' }}
          >
            <path d={p.star ? STAR : DIAMOND} />
          </svg>
        </span>
      ))}
    </div>
  );
}
