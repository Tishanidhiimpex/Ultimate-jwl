import { useId } from 'react';
import { cn } from '../../../utils/helpers';

// Top views of diamond cuts, drawn the way a cutter lays them out: the girdle
// outline, then the crown facets, each shaded as if lit from the upper left.
// Pure geometry on a 100×100 box, computed once per cut and cached.
//
//   Brilliant cuts (round, oval, pear, marquise, heart, cushion, radiant,
//   princess): a table, 8 star facets, 8 kite facets and 16 upper-girdle
//   facets. Rays from the stone's centre to its outline at 8 'main' angles
//   place every facet, so any outline gets the right pattern.
//   Step cuts (emerald, asscher, baguette, ...): rows of facets stepping in
//   toward a flat table.
// Through the table you see the pavilion underneath: dark 'arrows' pointing
// out from the centre of a brilliant, and the steps mirrored again and again
// in a step cut (the 'hall of mirrors').

const TAU = Math.PI * 2;
const TOP = -Math.PI / 2;

// ---------- outlines (clockwise from the top, screen coordinates) ----------

const sample = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * TAU));
const ellipse = (rx, ry) => sample(180, (t) => [50 + rx * Math.sin(t), 50 - ry * Math.cos(t)]);
const rect = (hw, hh) => [
  [50 - hw, 50 - hh],
  [50 + hw, 50 - hh],
  [50 + hw, 50 + hh],
  [50 - hw, 50 + hh],
];
// A rectangle with cut corners (c = length of the corner cut).
const chamfered = (hw, hh, c) => [
  [50 - hw + c, 50 - hh],
  [50 + hw - c, 50 - hh],
  [50 + hw, 50 - hh + c],
  [50 + hw, 50 + hh - c],
  [50 + hw - c, 50 + hh],
  [50 - hw + c, 50 + hh],
  [50 - hw, 50 + hh - c],
  [50 - hw, 50 - hh + c],
];
// Superellipse: a square with rounded corners, the cushion outline.
const cushionLine = (a, b, n) =>
  sample(180, (t) => {
    const s = Math.sin(t);
    const c = Math.cos(t);
    return [50 + a * Math.sign(s) * Math.abs(s) ** (2 / n), 50 - b * Math.sign(c) * Math.abs(c) ** (2 / n)];
  });
// Two circular arcs meeting in points at the top and bottom.
function marquiseLine(halfW, halfH, n = 90) {
  const d = (halfH * halfH - halfW * halfW) / (2 * halfW);
  const r = halfW + d;
  const p0 = Math.acos(d / r);
  const right = Array.from({ length: n }, (_, i) => {
    const p = -p0 + (2 * p0 * i) / n;
    return [50 - d + r * Math.cos(p), 50 + r * Math.sin(p)];
  });
  const left = Array.from({ length: n }, (_, i) => {
    const p = Math.PI - p0 + (2 * p0 * i) / n;
    return [50 + d + r * Math.cos(p), 50 + r * Math.sin(p)];
  });
  return [...right, ...left];
}
// Teardrop, point at the top.
const pearLine = (halfW, halfH) => sample(180, (t) => [50 + (halfW / 0.77) * Math.sin(t) * Math.sin(t / 2), 50 - halfH * Math.cos(t)]);
// The classic heart curve, cleft at the top.
const heartLine = () =>
  sample(220, (t) => {
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return [50 + 2.85 * x, 50 + 2.85 * (y - 2.5)];
  });

// ---------- facet layouts ----------

/** Where a ray from c at angle a meets the outline (nearest crossing). */
function hit(poly, c, a) {
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  let best = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i];
    const [x2, y2] = poly[(i + 1) % poly.length];
    const ex = x2 - x1;
    const ey = y2 - y1;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const qx = x1 - c[0];
    const qy = y1 - c[1];
    const t = (qx * ey - qy * ex) / den;
    const u = (qx * dy - qy * dx) / den;
    if (t > 1e-6 && u >= -1e-9 && u <= 1 + 1e-9) best = Math.min(best, t);
  }
  return [c[0] + dx * best, c[1] + dy * best];
}
const toward = (c, p, r) => [c[0] + (p[0] - c[0]) * r, c[1] + (p[1] - c[1]) * r];

function brilliant(poly, c, { table = 0.5, star = 0.78 } = {}) {
  const mains = 8;
  const step = TAU / mains;
  const at = (a) => hit(poly, c, a);
  const G = []; // girdle at each main
  const H = []; // girdle half-way between mains
  const T = []; // table corners
  const S = []; // star points
  for (let k = 0; k < mains; k++) {
    const a = TOP + k * step;
    G.push(at(a));
    H.push(at(a + step / 2));
    T.push(toward(c, G[k], table));
    S.push(toward(c, H[k], star));
  }
  // Points along the outline between two angles, so facets follow curves.
  const arc = (a0, a1) => [1, 2, 3].map((i) => at(a0 + (i / 4) * (a1 - a0)));
  const facets = [{ kind: 'table', pts: T }];
  // The pavilion seen through the table: 16 slivers from the centre,
  // alternating light and dark.
  for (let k = 0; k < mains; k++) {
    const next = (k + 1) % mains;
    const mid = toward(T[k], T[next], 0.5);
    facets.push({ kind: 'arrow', dark: true, pts: [c, T[k], mid] });
    facets.push({ kind: 'arrow', dark: false, pts: [c, mid, T[next]] });
  }
  for (let k = 0; k < mains; k++) {
    const next = (k + 1) % mains;
    const prev = (k + mains - 1) % mains;
    const a = TOP + k * step;
    facets.push({ kind: 'star', pts: [T[k], T[next], S[k]] });
    facets.push({ kind: 'kite', pts: [T[k], S[prev], G[k], S[k]] });
    facets.push({ kind: 'girdle', pts: [S[k], G[k], ...arc(a, a + step / 2), H[k]] });
    facets.push({ kind: 'girdle', pts: [S[k], H[k], ...arc(a + step / 2, a + step), G[next]] });
  }
  return facets;
}

function stepCut(poly, c, rings = [1, 0.83, 0.67, 0.52]) {
  const facets = [];
  for (let r = 0; r < rings.length - 1; r++) {
    for (let i = 0; i < poly.length; i++) {
      const j = (i + 1) % poly.length;
      facets.push({
        kind: 'step',
        band: r,
        pts: [toward(c, poly[i], rings[r]), toward(c, poly[j], rings[r]), toward(c, poly[j], rings[r + 1]), toward(c, poly[i], rings[r + 1])],
      });
    }
  }
  // The steps mirrored in the table, smaller each time.
  const mirrors = [rings[rings.length - 1], 0.41, 0.3, 0.19];
  for (let m = 0; m < mirrors.length - 1; m++) {
    facets.push({ kind: 'mirror', band: m, pts: poly.map((p) => toward(c, p, mirrors[m])) });
  }
  facets.push({ kind: 'mirror', band: mirrors.length - 1, pts: poly.map((p) => toward(c, p, mirrors[mirrors.length - 1])) });
  return facets;
}

// ---------- the cuts ----------

const CUTS = {
  Round: () => [ellipse(45, 45), [50, 50], 'brilliant'],
  Oval: () => [ellipse(31, 45), [50, 50], 'brilliant'],
  Marquise: () => [marquiseLine(24, 46), [50, 50], 'brilliant'],
  Pear: () => [pearLine(30, 45), [50, 58], 'brilliant'],
  Heart: () => [heartLine(), [50, 53], 'brilliant'],
  Cushion: () => [cushionLine(43, 43, 3.4), [50, 50], 'brilliant'],
  Radiant: () => [chamfered(33, 44, 8), [50, 50], 'brilliant'],
  Princess: () => [rect(41, 41), [50, 50], 'brilliant'],
  Trillion: () => [
    [
      [50, 8],
      [94, 84],
      [6, 84],
    ],
    [50, 59],
    'brilliant',
  ],
  Emerald: () => [chamfered(31, 44, 10), [50, 50], 'step'],
  Asscher: () => [chamfered(42, 42, 14), [50, 50], 'step'],
  Baguette: () => [rect(22, 45), [50, 50], 'step'],
};

const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const cache = new Map();
/** { table, facets, girdle } as SVG point lists for a shape name, or null. */
function cutDrawing(shape) {
  if (!CUTS[shape]) return null;
  if (!cache.has(shape)) {
    const [poly, c, style] = CUTS[shape]();
    // The pavilion seen through the table (arrows, deep mirrors) is left out: at icon size it is only noise
    const all = style === 'step' ? stepCut(poly, c).filter((f) => f.kind === 'step' || f.band < 2) : brilliant(poly, c).filter((f) => f.kind !== 'arrow');
    const table = all.find((f) => f.kind === 'table' || (f.kind === 'mirror' && f.band === 0));
    cache.set(shape, { table: pts(table.pts), facets: all.filter((f) => f !== table).map((f) => pts(f.pts)), girdle: pts(poly) });
  }
  return cache.get(shape);
}

// ---------- the icon ----------

// Two four-point glints that twinkle while the card is hovered (.stone-glint in App.css)
const GLINTS = [
  [35, 30, 9],
  [64, 63, 5.5],
];
const glint = ([x, y, r]) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

/**
 * A diamond shape as fine gold line art: girdle, table and facets. Decorative.
 * draw (optional): false keeps the lines hidden, true draws them in like a sketch (outline,
 * then table, then facets), starting after `delay` ms. Leave it out for a static icon.
 */
export default function ShapeIcon({ shape, className, style, draw, delay = 0 }) {
  const id = useId().replace(/:/g, '');
  const cut = cutDrawing(shape);
  if (!cut) return null;
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={cn('overflow-visible', draw !== undefined && 'shape-draw', draw && 'is-drawn', className)}
      style={draw !== undefined ? { ...style, '--d': `${delay}ms` } : style}
    >
      <defs>
        {/* Light gold at the top left, deeper gold at the bottom right, as if lit from above */}
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e3bd" />
          <stop offset="0.5" stopColor="#d4b57a" />
          <stop offset="1" stopColor="#9c7c43" />
        </linearGradient>
        <radialGradient id={`t${id}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#e6cf9c" stopOpacity="0.28" />
          <stop offset="1" stopColor="#b8975a" stopOpacity="0.04" />
        </radialGradient>
      </defs>
      <polygon points={cut.girdle} fill={`url(#t${id})`} stroke="none" className="sd-fill" />
      <g fill="none" stroke={`url(#g${id})`} strokeWidth="0.8" strokeLinejoin="round" opacity="0.8">
        {cut.facets.map((f, i) => (
          <polygon key={i} points={f} pathLength="1" className="sd" style={{ '--o': `${600 + i * 25}ms` }} />
        ))}
      </g>
      <polygon
        points={cut.table}
        fill="none"
        stroke={`url(#g${id})`}
        strokeWidth="1.1"
        strokeLinejoin="round"
        pathLength="1"
        className="sd"
        style={{ '--o': '350ms' }}
      />
      <polygon
        points={cut.girdle}
        fill="none"
        stroke={`url(#g${id})`}
        strokeWidth="2"
        strokeLinejoin="round"
        pathLength="1"
        className="sd"
      />
      {GLINTS.map((g) => (
        <path key={g.join()} d={glint(g)} fill="#fff8e8" className="stone-glint" />
      ))}
    </svg>
  );
}
