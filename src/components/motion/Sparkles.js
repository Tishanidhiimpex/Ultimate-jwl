// Small four-point star glints that twinkle over jewellery while its card (a `.group`) is hovered.
// Place inside a positioned (relative/absolute) container. `always`: twinkle all the time, not only on hover.
const DEFAULT_SPOTS = [
  { x: 38, y: 34, size: 18, delay: 0 },
  { x: 62, y: 46, size: 12, delay: 500 },
  { x: 48, y: 60, size: 15, delay: 950 },
];

export default function Sparkles({ spots = DEFAULT_SPOTS, always = false }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 ${always ? 'glints-always' : ''}`}>
      {spots.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="glint absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, marginLeft: -s.size / 2, marginTop: -s.size / 2, animationDelay: `${s.delay}ms` }}
        >
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="#fffaf0" style={{ filter: 'drop-shadow(0 0 4px rgba(255,240,200,0.95))' }} />
        </svg>
      ))}
    </span>
  );
}
