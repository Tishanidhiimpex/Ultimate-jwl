import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import useInView from '../../components/motion/useInView';
import useScrollFx from '../../components/motion/useScrollFx';
import { scrollToElement } from '../../components/motion/SiteMotion';
import { DIAMOND_SHAPES } from '../../data/categories';
import { cn, jewelryImage } from '../../utils/helpers';

// Paste the YouTube embed link of "Ultimate Diamond on CNBC" here,
// e.g. 'https://www.youtube.com/embed/VIDEO_ID'. Until then the play button is hidden.
const VIDEO_URL = '';
const VIDEO_POSTER = jewelryImage('1605100804763-247f67b3557e', 1600, 900);

// ---------------------------------------------------------------------------
// Diamond drawings (our own SVG illustrations)
// ---------------------------------------------------------------------------
const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)];
};

// Facet lines of a round brilliant seen from above (viewBox -50..50)
const BRILLIANT_LINES = (() => {
  const lines = [];
  const table = Array.from({ length: 8 }, (_, i) => polar(20, i * 45 + 22.5));
  const star = Array.from({ length: 8 }, (_, i) => polar(33, i * 45));
  const girdle = Array.from({ length: 16 }, (_, i) => polar(46, i * 22.5));
  lines.push(`M${table.map((p) => p.join(',')).join('L')}Z`);
  for (let i = 0; i < 8; i++) {
    const s = star[i];
    lines.push(`M${table[(i + 7) % 8].join(',')}L${s.join(',')}L${table[i].join(',')}`);
    lines.push(`M${girdle[(i * 2 + 15) % 16].join(',')}L${s.join(',')}L${girdle[(i * 2 + 1) % 16].join(',')}`);
    lines.push(`M${table[i].join(',')}L${girdle[(i * 2 + 1) % 16].join(',')}`);
  }
  return lines;
})();

// Inclusion specks, revealed by clarity grade (more = lower clarity)
const SPECKS = [
  [-8, 6, 1.2], [12, -10, 1], [-18, -14, 1.3], [20, 14, 1.5], [3, -22, 1.2], [-25, 10, 1.6],
  [9, 24, 1.8], [-6, -4, 2.2], [26, -4, 2], [-14, 24, 2.4], [15, 3, 2.6], [-28, -6, 2.2],
];

function BrilliantTop({ tint = '#f6f8fb', edge = '#9aa3ad', specks = 0, haze = 0, glow, className, id }) {
  const gid = `g-${id}`;
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor={tint} />
          <stop offset="100%" stopColor={edge} />
        </radialGradient>
      </defs>
      <circle r="46" fill={`url(#${gid})`} style={{ transition: 'fill 0.5s' }} />
      {glow && <circle r="46" fill={glow} style={{ mixBlendMode: 'screen', transition: 'opacity 0.6s' }} />}
      <g fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="0.6">
        {BRILLIANT_LINES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.35">
        {BRILLIANT_LINES.map((d) => (
          <path key={`s${d}`} d={d} transform="translate(0.6 0.6)" />
        ))}
      </g>
      {SPECKS.slice(0, specks).map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="rgba(40,40,40,0.75)" />
      ))}
      {haze > 0 && <circle r="46" fill="#ffffff" opacity={haze} />}
      <circle r="46" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="0.8" />
    </svg>
  );
}

// Outline of a brilliant seen from above, for the clarity scale (gold lines, no fill)
function BrilliantOutline({ specks = 0, className }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <circle r="46" fill="#000" stroke="#e6cf9c" strokeWidth="1.4" />
      <g fill="none" stroke="#e6cf9c" strokeWidth="0.7">
        {BRILLIANT_LINES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {SPECKS.slice(0, specks).map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#f5e7c4" />
      ))}
    </svg>
  );
}

// Side profile of a cut: table width, crown height and pavilion depth (viewBox -60..60, -40..70)
function profilePaths({ table, crown, pav }) {
  const t = table / 2;
  return {
    outline: `M${-t},${-crown}L${t},${-crown}L50,0L0,${pav}L-50,0Z`,
    facets: `M-50,0H50M${-t},${-crown}L-25,0L0,${pav}M${t},${-crown}L25,0L0,${pav}M${-t / 2},${-crown}L-25,0M${t / 2},${-crown}L25,0M-25,0L0,${pav * 0.55}M25,0L0,${pav * 0.55}`,
  };
}

const CUTS = [
  {
    name: 'Ideal Cut',
    p: { table: 56, crown: 16, pav: 43 },
    // light comes in, bounces off both sides of the pavilion and returns to the eye
    ray: 'M-14,-40L-14,30L14,30L14,-40',
    note: 'Light returns to the eye',
  },
  { name: 'Fine Cut', p: { table: 62, crown: 14, pav: 40 }, ray: 'M-14,-40L-14,28L16,22L22,-40', note: 'Most light returns' },
  { name: 'Shallow Cut', p: { table: 70, crown: 9, pav: 26 }, ray: 'M-14,-40L-14,19L30,66', note: 'Light leaks out the bottom' },
  { name: 'Deep Cut', p: { table: 52, crown: 18, pav: 60 }, ray: 'M-14,-40L-14,44L14,44L60,70', note: 'Light escapes the side' },
];

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
const COLOR_LETTERS = 'DEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const COLOR_GROUPS = [
  { label: 'Colorless', from: 0, to: 2 },
  { label: 'Near Colorless', from: 3, to: 6 },
  { label: 'Faint', from: 7, to: 9 },
  { label: 'Very Light', from: 10, to: 14 },
  { label: 'Light', from: 15, to: 22 },
];

const mix = (a, b, t) => {
  const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16));
  const pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};
const colorTint = (i) => mix('f4f8ff', 'e3c25e', Math.pow(i / 22, 0.85));

const CLARITY = [
  { grade: 'FL', label: 'Flawless', specks: 0 },
  { grade: 'IF', label: 'Internally Flawless', specks: 0 },
  { grade: 'VVS1 VVS2', label: 'Very Very Slightly Included', specks: 1 },
  { grade: 'VS1 VS2', label: 'Very Slightly Included', specks: 3 },
  { grade: 'SI1 SI2', label: 'Slightly Included', specks: 6 },
  { grade: 'I1 I2 I3', label: 'Included', specks: 12 },
];

// Approximate diameters of a round brilliant, in mm
const CARATS = [
  { ct: 0.5, mm: 5.2 },
  { ct: 1, mm: 6.5 },
  { ct: 1.5, mm: 7.4 },
  { ct: 2, mm: 8.2 },
  { ct: 2.5, mm: 8.8 },
];

const EDU_SHAPES = ['Round', 'Oval', 'Marquise', 'Princess', 'Radiant', 'Cushion', 'Pear', 'Emerald', 'Asscher', 'Heart'].map((name) =>
  DIAMOND_SHAPES.find((s) => s.name === name)
);

const FLUORESCENCE = [
  { label: 'None', glow: 0 },
  { label: 'Faint', glow: 0.25 },
  { label: 'Medium', glow: 0.45 },
  { label: 'Strong', glow: 0.65 },
  { label: 'Very Strong', glow: 0.85 },
];

const REPORT_POINTS = [
  ['Date', 'When the diamond was examined.'],
  ['Report Number', "Unique ID for your diamond. You can look it up on GIA's website."],
  ['Shape & Style', "The diamond's shape (like round or oval) and how it's cut."],
  ['Measurements', 'Diamond size: either diameter or length × width × depth.'],
  ['Carat Weight', 'How much the diamond weighs (1 carat = 0.2 grams).'],
  ['Color Grade', 'Letters from D (colorless) to Z (light yellow or brown).'],
  ['Clarity Grade', 'Rates how clean the diamond is (from Flawless to Included).'],
  ['Cut Grade', 'How well the diamond is cut (Excellent to Poor). Not on all reports.'],
  ['Polish', 'How smooth the surface is.'],
  ['Symmetry', 'How well the facets are aligned.'],
  ['Fluorescence', 'How the diamond glows under UV light (None to Strong).'],
  ['Clarity Characteristics', 'Shows spots or marks inside the diamond (with a diagram sometimes).'],
  ['Inscription', 'Any text or ID number laser-etched on the diamond.'],
  ['Comments', 'Extra notes about the diamond, if any.'],
  ['Proportion Diagram', "Drawing showing the diamond's shape and cut angles."],
  ['Color Scale', 'Where the diamond ranks in color.'],
  ['Clarity Scale', 'Where it ranks in clarity.'],
  ['Cut Scale', 'Where it ranks in cut quality.'],
  ['QR Code', "Scan it to verify the diamond on GIA's site."],
  ['Security Features', "Things like watermarks, holograms, or barcodes to prove it's real."],
];

// Sample values for the illustrated report (rows 1–14)
const REPORT_ROWS = [
  ['Date', 'March 17, 2020'],
  ['Report Number', '0000000000'],
  ['Shape and Cutting Style', 'Round Brilliant'],
  ['Measurements', '6.26 - 6.60 x 4.41 mm'],
  ['Carat Weight', '1.13 carat'],
  ['Color Grade', 'H'],
  ['Clarity Grade', 'I1'],
  ['Cut Grade', 'Excellent'],
  ['Polish', 'Good'],
  ['Symmetry', 'Fair'],
  ['Fluorescence', 'None'],
  ['Clarity Characteristics', 'Feather, Crystal'],
  ['Inscription(s)', 'Laser inscription'],
  ['Comments', '—'],
];

const TONES = [
  { key: 'clean', label: 'No BGM', tint: '#f4f8ff', edge: '#9aa3ad', haze: 0, text: 'Bright, crisp and lively' },
  { key: 'brown', label: 'Brown', tint: '#c7ab86', edge: '#6e5a43', haze: 0, text: 'Brown makes the diamond look muddy' },
  { key: 'honey', label: 'Honey', tint: '#efd27e', edge: '#a8873b', haze: 0, text: 'Honey adds a yellow tint' },
  { key: 'milky', label: 'Milky', tint: '#eef1f4', edge: '#b9bec4', haze: 0.38, text: 'Milky makes it look cloudy' },
];

const COMPARE = [
  { title: 'J- Color Diamond, Brown Tint', tint: '#d9c4a0', edge: '#7d6a4f', haze: 0 },
  { title: 'J- Color Diamond, No BGM', tint: '#f3ecd2', edge: '#a9a388', haze: 0 },
  { title: 'F- Color Diamond, Milky Effect', tint: '#f2f4f6', edge: '#c4c8cc', haze: 0.35 },
  { title: 'F- Color Diamond, No BGM', tint: '#f7f9fc', edge: '#99a2ac', haze: 0 },
];

// ---------------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------------
// Gold rule that wipes open from the centre, with a slowly turning diamond in the middle
function GoldRule() {
  return (
    <div className="mx-auto mb-8 flex w-56 items-center justify-center gap-3">
      <Reveal variant="clip-x" duration={1200} className="h-px flex-1 [transform:scaleX(-1)]">
        <span className="block h-full w-full bg-gradient-to-l from-transparent to-accent" />
      </Reveal>
      <span className="h-2 w-2 shrink-0 animate-spin-slow border border-accent bg-accent/30 shadow-[0_0_12px_rgba(230,207,156,0.8)] motion-reduce:animate-none" />
      <Reveal variant="clip-x" duration={1200} className="h-px flex-1">
        <span className="block h-full w-full bg-gradient-to-r from-accent to-transparent" />
      </Reveal>
    </div>
  );
}

// Twinkling glints over a featured diamond
const GLINT_SPOTS = [
  { x: 32, y: 30, size: 18, delay: 0 },
  { x: 70, y: 42, size: 12, delay: 800 },
  { x: 48, y: 70, size: 15, delay: 1600 },
];

// Card with a rotating glow border and a cursor spotlight inside
function GlowCard({ className, children }) {
  return (
    <div className="glow-border rounded-3xl bg-white/10">
      <div onMouseMove={trackSpot} className={cn('relative overflow-hidden rounded-[calc(1.5rem-1px)]', className)}>
        <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.1) }} />
        {children}
      </div>
    </div>
  );
}

function SectionTitle({ numeral, title, children, id }) {
  return (
    <div id={id} className="scroll-mt-40 text-center">
      <GoldRule />
      <SplitText
        as="h2"
        className="text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]"
        parts={[...(numeral ? [{ t: `${numeral}. `, c: 'text-accent' }] : []), { t: title, c: 'italic text-gold-shimmer' }]}
      />
      {children && (
        <Reveal variant="blur" delay={200} className="mx-auto mt-6 max-w-3xl space-y-4 text-[16px] leading-relaxed text-white/65">
          {children}
        </Reveal>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
function Hero() {
  // Scroll parallax: as the hero leaves, the framed title sinks, shrinks a little and fades
  const ref = useScrollFx((el, rect) => {
    el.style.setProperty('--hp', Math.min(1, Math.max(0, -rect.top / rect.height)).toFixed(3));
  });

  return (
    <section ref={ref} onMouseMove={trackSpot} className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-black py-28">
      {/* Smoky, slowly moving light */}
      <div className="pointer-events-none absolute inset-0">
        <div className="smoke absolute -left-[10%] top-[5%] h-[70%] w-[60%] rounded-full bg-white/10 blur-[110px]" />
        <div className="smoke absolute right-[-10%] top-[20%] h-[80%] w-[50%] rounded-full bg-accent/25 blur-[130px]" style={{ animationDelay: '-6s' }} />
        <div className="smoke absolute bottom-[-20%] left-[25%] h-[60%] w-[55%] rounded-full bg-[#8a2b10]/30 blur-[140px]" style={{ animationDelay: '-12s' }} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(0,0,0,0.75)_80%)]" />
      {/* Gold light that follows the cursor */}
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.14, 520) }} />

      <div
        className="relative mx-6 w-full max-w-3xl will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--hp, 0) * 140px), 0) scale(calc(1 - var(--hp, 0) * 0.08))',
          opacity: 'calc(1 - var(--hp, 0) * 1.3)',
        }}
      >
        {/* Glints twinkling on the corners of the frame */}
        <Sparkles
          always
          spots={[
            { x: -2, y: -4, size: 22, delay: 1400 },
            { x: 101, y: 12, size: 14, delay: 2200 },
            { x: 96, y: 104, size: 18, delay: 3000 },
            { x: 6, y: 92, size: 12, delay: 3800 },
          ]}
        />
        {/* Three offset frames draw themselves in */}
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="frame-draw pointer-events-none absolute border border-white/40"
            style={{ inset: `${-20 + i * 20}px ${20 - i * 20}px ${20 - i * 20}px ${-20 + i * 20}px`, animationDelay: `${300 + i * 250}ms` }}
          />
        ))}
        <div className="relative px-8 py-20 text-center md:py-24">
          <Reveal variant="fade" delay={900} className="text-[13px] uppercase tracking-[0.4em] text-white/80">
            Ultimate Guide
          </Reveal>
          <SplitText as="h1" delay={1100} className="mt-6 text-[clamp(46px,7vw,96px)] font-light leading-[1]" parts={['Diamond ', { t: 'Education', c: 'italic text-gold-shimmer' }]} />
        </div>
      </div>
    </section>
  );
}

function CnbcVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        <Reveal variant="scale" duration={1200}>
          <div className="group relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-black">
            {playing && VIDEO_URL ? (
              <iframe
                title="Ultimate Diamond on CNBC"
                src={`${VIDEO_URL}${VIDEO_URL.includes('?') ? '&' : '?'}autoplay=1`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <>
                <img src={VIDEO_POSTER} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />
                <div className="absolute left-6 top-6 flex items-center gap-3 md:left-8 md:top-8">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-noir">
                    <Icon name="diamond" size={18} />
                  </span>
                  <span>
                    <span className="block font-heading text-[22px] leading-none text-white">Ultimate Diamond on CNBC</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.25em] text-white/55">Ultimate Diamond</span>
                  </span>
                </div>
                {VIDEO_URL && (
                  <button
                    onClick={() => setPlaying(true)}
                    aria-label="Play video"
                    className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-noir transition-transform duration-500 hover:scale-110"
                  >
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
                    <svg viewBox="0 0 24 24" className="relative ml-1 h-8 w-8 fill-current" aria-hidden="true">
                      <path d="M7 4v16l13-8z" />
                    </svg>
                  </button>
                )}
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOUR_CS = [
  { id: 'color', label: 'Color' },
  { id: 'cut', label: 'Cut' },
  { id: 'clarity', label: 'Clarity' },
  { id: 'carat', label: 'Carat' },
];

// Sticky 4Cs menu that follows the section you're reading
function FourCsNav() {
  const [active, setActive] = useState('color');
  useEffect(() => {
    const els = FOUR_CS.map((c) => document.getElementById(`sec-${c.id}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('sec-', ''))),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Gold bar under the menu fills as you read from Color down to the end of Carat
  const bar = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const first = document.getElementById('sec-color');
      const last = document.getElementById('sec-carat');
      if (!first || !last || !bar.current) return;
      const top = first.getBoundingClientRect().top;
      const total = last.getBoundingClientRect().bottom - top;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - top) / total));
      bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="sticky top-0 z-30 border-y border-white/10 bg-noir/85 backdrop-blur-xl">
      <span className="absolute inset-x-0 -bottom-px h-px">
        <span ref={bar} className="block h-full origin-left bg-gradient-to-r from-accent via-champagne to-accent shadow-[0_0_10px_rgba(230,207,156,0.8)]" style={{ transform: 'scaleX(0)' }} />
      </span>
      <nav aria-label="The 4Cs" className="container flex items-center justify-center gap-2 py-3 sm:gap-4">
        {FOUR_CS.map((c, i) => (
          <a
            key={c.id}
            href={`#sec-${c.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToElement(document.getElementById(`sec-${c.id}`), -70);
            }}
            className={cn(
              'relative rounded-full px-4 py-2 text-[12px] font-medium uppercase tracking-[0.25em] transition-colors duration-300 sm:px-6',
              active === c.id ? 'bg-accent text-noir' : 'text-white/60 hover:text-white'
            )}
          >
            <span className="mr-2 hidden text-[10px] opacity-60 sm:inline">0{i + 1}</span>
            {c.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

function ColorSection() {
  const [index, setIndex] = useState(5); // H
  const [ref, inView] = useInView({ threshold: 0.3 });
  const group = COLOR_GROUPS.find((g) => index >= g.from && index <= g.to);

  return (
    <section id="sec-color" className="scroll-mt-24 py-24">
      <div className="container">
        <SectionTitle numeral="I" title="Color">
          <p>
            Although many people think of gem quality diamonds are colorless, truly colorless diamonds are actually very rare. Most
            diamonds used in jewelry are nearly colorless with tints of yellow or browns. Color grades are determined by comparing
            each diamond to a master set. Each letter grade represents a range of color and is a measure of how noticeable a color is.
          </p>
        </SectionTitle>

        <div ref={ref} className="mx-auto mt-16 grid max-w-5xl items-center gap-12 lg:grid-cols-[300px_1fr]">
          {/* Live diamond */}
          <div className="relative mx-auto w-56 sm:w-64">
            <div className="absolute inset-0 rounded-full blur-[60px] transition-colors duration-500" style={{ background: `${colorTint(index)}55` }} />
            <div className="relative">
              <BrilliantTop id="color" tint={colorTint(index)} edge={mix('9aa3ad', 'a8873b', index / 22)} className="relative w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]" />
              <Sparkles always spots={GLINT_SPOTS} />
            </div>
            <p className="mt-6 text-center">
              <span className="font-heading text-[56px] leading-none text-champagne">{COLOR_LETTERS[index]}</span>
              <span className="mt-1 block text-[11px] uppercase tracking-[0.3em] text-white/55">{group.label}</span>
            </p>
          </div>

          {/* Scale: hover, click or drag across the letters */}
          <div>
            <div className="mb-3 hidden grid-cols-[repeat(23,minmax(0,1fr))] text-center text-[10px] uppercase tracking-[0.15em] sm:grid">
              {COLOR_GROUPS.map((g) => (
                <span
                  key={g.label}
                  className={cn('border-b pb-2 transition-colors', index >= g.from && index <= g.to ? 'border-accent text-champagne' : 'border-white/15 text-white/45')}
                  style={{ gridColumn: `${g.from + 1} / ${g.to + 2}` }}
                >
                  {g.label}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-[repeat(23,minmax(0,1fr))] overflow-hidden rounded-xl border border-white/15">
              {COLOR_LETTERS.map((l, i) => (
                <button
                  key={l}
                  onMouseEnter={() => setIndex(i)}
                  onFocus={() => setIndex(i)}
                  onClick={() => setIndex(i)}
                  aria-label={`Color ${l}`}
                  className={cn(
                    'relative border-r border-white/10 py-4 font-heading text-[16px] transition-all duration-300 last:border-r-0 sm:text-[20px]',
                    i === index ? 'bg-accent text-noir' : 'text-white/75 hover:bg-white/5',
                    inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  )}
                  style={{ transitionDelay: inView ? `${i * 25}ms` : '0ms' }}
                >
                  <span className="absolute inset-x-1 bottom-1 h-1 rounded-full" style={{ background: colorTint(i) }} />
                  {l}
                </button>
              ))}
            </div>
            <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-white/40">Hover the scale to see each grade</p>
          </div>
        </div>

        <Reveal variant="blur" className="mx-auto mt-14 max-w-3xl space-y-4 text-center text-[16px] leading-relaxed text-white/65">
          <p>
            Color grades are determined by comparing each diamond to a master set. Each letter grade represents a range of color and is
            a measure of how noticeable a color is.
          </p>
          <p>
            <span className="text-champagne">Fluorescence.</span> Some diamonds can emit a visible light when exposed to ultraviolet
            radiation, but fluorescence is not a factor in determining color or clarity grades. However, a description of its strength
            and color is provided on GIA Reports as an additional identifying characteristic.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function CutProfile({ cut, inView, index }) {
  const { outline, facets } = profilePaths(cut.p);
  return (
    <figure className="group text-center">
      <svg viewBox="-60 -45 120 115" className="mx-auto w-full max-w-[220px]" aria-hidden="true">
        <g fill="none" stroke="#e6cf9c" strokeLinejoin="round">
          <path
            d={outline}
            strokeWidth="1.3"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={inView ? 0 : 1}
            style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(0.65,0,0.35,1) ${index * 200}ms` }}
          />
          <path d={facets} strokeWidth="0.6" opacity={inView ? 0.7 : 0} style={{ transition: `opacity 1s ${index * 200 + 900}ms` }} />
        </g>
        {inView && (
          <path d={cut.ray} fill="none" stroke="#fff7dd" strokeWidth="1.6" strokeLinecap="round" pathLength="100" className="ray-run" style={{ filter: 'drop-shadow(0 0 3px #f5e7c4)', animationDelay: `${index * 200 + 1200}ms` }} />
        )}
      </svg>
      <figcaption className="mt-4">
        <span className="block text-[13px] uppercase tracking-[0.25em] text-white">{cut.name}</span>
        <span className="mt-1 block text-[12px] text-white/45">{cut.note}</span>
      </figcaption>
    </figure>
  );
}

// Labelled anatomy of a round brilliant: measurement lines draw in one after another
function CutAnatomy() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const { outline, facets } = profilePaths({ table: 56, crown: 18, pav: 44 });
  const dims = [
    { d: 'M-50,-34H50', label: 'Girdle Diameter', x: 0, y: -38, anchor: 'middle' },
    { d: 'M-28,-25H28', label: 'Table', x: 0, y: -28, anchor: 'middle' },
    { d: 'M-58,-18V-2', label: 'Crown Height', x: -61, y: -9, anchor: 'end' },
    { d: 'M-58,-1V2', label: 'Girdle Thickness', x: -61, y: 4, anchor: 'end' },
    { d: 'M-58,3V44', label: 'Pavilion Depth', x: -61, y: 25, anchor: 'end' },
    { d: 'M58,-18V44', label: 'Depth', x: 61, y: 14, anchor: 'start' },
  ];
  return (
    <div ref={ref} className="mx-auto mt-16 max-w-3xl">
      <svg viewBox="-110 -46 220 98" className="w-full" aria-label="Diamond anatomy: girdle diameter, table, crown height, girdle thickness, pavilion depth and depth">
        <g fill="none" stroke="#e6cf9c" strokeLinejoin="round">
          <path d={outline} strokeWidth="0.9" pathLength="1" strokeDasharray="1" strokeDashoffset={inView ? 0 : 1} style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.65,0,0.35,1)' }} />
          <path d={facets} strokeWidth="0.4" opacity={inView ? 0.7 : 0} style={{ transition: 'opacity 1s 1s' }} />
        </g>
        {dims.map((m, i) => (
          <g key={m.label} style={{ opacity: inView ? 1 : 0, transition: `opacity 0.6s ${1200 + i * 250}ms` }}>
            <path d={m.d} stroke="#ffffff" strokeWidth="0.4" pathLength="1" strokeDasharray="1" strokeDashoffset={inView ? 0 : 1} style={{ transition: `stroke-dashoffset 0.7s ${1200 + i * 250}ms` }} />
            <text x={m.x} y={m.y} textAnchor={m.anchor} className="fill-white/70 font-body uppercase" style={{ fontSize: 3.6, letterSpacing: 0.4 }}>
              {m.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CutSection() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section id="sec-cut" className="scroll-mt-24 py-24">
      <div className="container">
        <SectionTitle numeral="II" title="Cut">
          <p>
            A polished diamond's beauty lies on its complex relationship with light. The magnificent display you see is made up of
            three attributes: <span className="text-champagne">Brightness</span> is the combination of all white light reflecting from
            the surface and interior of diamond. <span className="text-champagne">Fire</span> describes the "flares" of color emitted
            from diamond. <span className="text-champagne">Scintillation</span> describes the pattern of light and dark areas and the
            sparkle you see when the diamond, the light, or the observer moves.
          </p>
        </SectionTitle>

        <div ref={ref} className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-10 lg:grid-cols-4">
          {CUTS.map((c, i) => (
            <CutProfile key={c.name} cut={c} inView={inView} index={i} />
          ))}
        </div>

        <Reveal variant="blur" className="mx-auto mt-14 max-w-3xl text-center text-[16px] leading-relaxed text-white/65">
          A diamond's proportions affect its light performance, which in turn affects its beauty and overall appeal. Diamonds with fine
          proportions, symmetry, and polish optimize their interaction with light, and have increased brightness, fire and
          scintillation.
        </Reveal>
        <CutAnatomy />
      </div>
    </section>
  );
}

// Diamond with a magnifying loupe that follows the cursor
function LoupeDiamond({ specks }) {
  const box = useRef(null);
  const [pos, setPos] = useState(null);
  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width });
  };
  const ZOOM = 2.6;
  const LENS = 84;

  return (
    <div ref={box} onMouseMove={move} onMouseLeave={() => setPos(null)} className="relative mx-auto w-36 cursor-none sm:w-40">
      <BrilliantOutline specks={specks} className="w-full" />
      {pos && (
        <div
          className="pointer-events-none absolute overflow-hidden rounded-full border-2 border-champagne bg-black shadow-[0_0_30px_rgba(230,207,156,0.5)]"
          style={{ width: LENS, height: LENS, left: pos.x - LENS / 2, top: pos.y - LENS / 2 }}
        >
          <div className="absolute" style={{ width: pos.w * ZOOM, left: -(pos.x * ZOOM - LENS / 2), top: -(pos.y * ZOOM - LENS / 2) }}>
            <BrilliantOutline specks={specks} className="w-full" />
          </div>
        </div>
      )}
    </div>
  );
}

function ClaritySection() {
  return (
    <section id="sec-clarity" className="scroll-mt-24 py-24">
      <div className="container">
        <SectionTitle numeral="III" title="Clarity" />
        <ul className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3">
          {CLARITY.map((c, i) => (
            <Reveal as="li" key={c.grade} variant="up" delay={(i % 3) * 120} className="text-center">
              <div className="mx-auto flex max-w-[220px] items-center justify-between border-x border-white/40 px-4 pb-4">
                <span className="mx-auto font-heading text-[22px] text-white">{c.grade}</span>
              </div>
              <div className="py-3">
                <LoupeDiamond specks={c.specks} />
              </div>
              <div className="mx-auto max-w-[220px] border-x border-b border-white/40 pt-4" />
              <p className="mt-4 text-[13px] uppercase leading-snug tracking-[0.2em] text-white/80">{c.label}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 text-center text-[12px] uppercase tracking-[0.2em] text-white/40">Hover a diamond to look through the loupe</p>
        <Reveal variant="blur" className="mx-auto mt-10 max-w-3xl text-center text-[16px] leading-relaxed text-white/65">
          Inclusions are small imperfections that form naturally inside a diamond as it grows. They can be tiny crystals, lines, or
          cloudy spots. Most of the time, they're not visible to the eye and don't affect how the diamond sparkles. Jewelers check them
          under magnification to gauge the quality and attractiveness of a particular stone.
        </Reveal>
      </div>
    </section>
  );
}

function CaratSection() {
  const [i, setI] = useState(1);
  const c = CARATS[i];
  const maxMm = CARATS[CARATS.length - 1].mm;

  return (
    <section id="sec-carat" className="scroll-mt-24 py-24">
      <div className="container">
        <SectionTitle numeral="IV" title="Carat">
          <p>
            One carat equals 200 milligrams in weight. For diamonds under one carat, each carat is divided into 100 points – similar to
            pennies in a dollar.
          </p>
          <p className="text-champagne">0.75 ct. = 75 points, 1/2 ct. = 50 points.</p>
        </SectionTitle>

        <Reveal variant="scale" duration={1200} className="mx-auto mt-16 max-w-4xl">
          <GlowCard className="bg-gradient-to-b from-noir-100 to-black p-8 md:p-12">
            <div className="relative grid items-center gap-10 md:grid-cols-[1fr_1fr]">
              {/* Diamond grows with the slider */}
              <div className="grid h-64 place-items-center">
                <div className="relative transition-all duration-700 ease-out" style={{ width: `${(c.mm / maxMm) * 220}px` }}>
                  <BrilliantTop id="carat" className="w-full drop-shadow-[0_0_40px_rgba(230,207,156,0.35)]" />
                  <Sparkles always spots={GLINT_SPOTS} />
                </div>
              </div>

              <div>
                <p className="font-heading text-[72px] font-light leading-none text-champagne">
                  {c.ct.toFixed(2)} <span className="text-[28px] text-white/60">ct</span>
                </p>
                <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-white/10 py-5 text-center">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/45">Points</dt>
                    <dd className="mt-1 font-heading text-[26px] text-white">{Math.round(c.ct * 100)}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/45">Weight</dt>
                    <dd className="mt-1 font-heading text-[26px] text-white">{Math.round(c.ct * 200)} mg</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/45">Approx. Size</dt>
                    <dd className="mt-1 font-heading text-[26px] text-white">{c.mm} mm</dd>
                  </div>
                </dl>
                <label className="mt-8 block">
                  <span className="sr-only">Carat weight</span>
                  <input
                    type="range"
                    min="0"
                    max={CARATS.length - 1}
                    step="1"
                    value={i}
                    onChange={(e) => setI(Number(e.target.value))}
                    className="w-full accent-[#b8975a]"
                  />
                </label>
                <div className="mt-2 flex justify-between text-[11px] uppercase tracking-[0.15em] text-white/50">
                  {CARATS.map((x, k) => (
                    <button key={x.ct} onClick={() => setI(k)} className={cn('transition-colors', k === i && 'text-champagne')}>
                      {x.ct} ct
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* All sizes side by side, to scale */}
            <div className="relative mt-10 flex items-end justify-center gap-6 border-t border-white/10 pt-8 sm:gap-10">
              {CARATS.map((x, k) => (
                <button key={x.ct} onClick={() => setI(k)} className="group flex flex-col items-center gap-3" aria-label={`${x.ct} carat`}>
                  <span className={cn('block transition-transform duration-500', k === i ? 'scale-110' : 'opacity-60 group-hover:opacity-100')} style={{ width: `${x.mm * 6}px` }}>
                    <BrilliantTop id={`c${k}`} className="w-full" />
                  </span>
                  <span className={cn('text-[11px] uppercase tracking-[0.15em]', k === i ? 'text-champagne' : 'text-white/45')}>{x.ct} ct</span>
                </button>
              ))}
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}

function ShapesSection() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  return (
    <section className="py-24">
      <div className="container">
        <SectionTitle title="Diamond Shapes" />
        <ul ref={ref} className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {EDU_SHAPES.map((s, i) => (
            <li key={s.name} className={cn('transition-all duration-700 ease-out', inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0')} style={{ transitionDelay: `${i * 70}ms` }}>
              <Link
                to="/shop/engagement-rings"
                className="group flex h-full flex-col items-center rounded-2xl border border-white/10 bg-noir-50 px-4 pb-6 pt-8 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_24px_50px_-24px_rgba(184,151,90,0.55)]"
              >
                <span className="relative grid h-24 w-24 place-items-center rounded-full bg-black shadow-[inset_0_0_30px_rgba(184,151,90,0.12)]">
                  <span className="absolute inset-0 rounded-full border border-dashed border-accent/0 transition-colors duration-500 group-hover:animate-spin-slow group-hover:border-accent/50" />
                  <svg viewBox="0 0 48 48" className="h-14 w-14 fill-accent/10 stroke-champagne stroke-[1.2] transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                    <path
                      d={s.path}
                      pathLength="1"
                      strokeDasharray="1"
                      strokeDashoffset={inView ? 0 : 1}
                      style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(0.65,0,0.35,1) ${300 + i * 90}ms` }}
                    />
                  </svg>
                </span>
                <span className="mt-5 font-heading text-[24px] text-white">{s.name}</span>
                <span className="mt-3 border-b border-accent/40 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent transition-colors group-hover:border-champagne group-hover:text-champagne">
                  {s.name} Shape Rings
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FluorescenceSection() {
  const [uv, setUv] = useState(false);
  return (
    <section className="relative overflow-hidden py-24">
      {/* the whole section turns "blacklight" blue when UV is on */}
      <div className={cn('pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(60,80,255,0.28),transparent_65%)] transition-opacity duration-700', uv ? 'opacity-100' : 'opacity-0')} />
      <div className="container relative">
        <SectionTitle title="All About 4Cs">
          <p>
            The 4Cs are only part of the story. With sixty years of expertise, we guide you past the jargon and make the process clear,
            so you can feel confident taking home a diamond of exceptional beauty that you'll love for life.
          </p>
        </SectionTitle>

        <div className="mt-20 text-center">
          <SplitText as="h3" className="text-[clamp(32px,3.4vw,46px)] font-light" parts={[{ t: 'Fluorescence', c: 'italic text-gold-shimmer' }]} />
          <button
            onClick={() => setUv((v) => !v)}
            aria-pressed={uv}
            className={cn(
              'mx-auto mt-6 flex items-center gap-3 rounded-full border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.2em] transition-all duration-500',
              uv ? 'border-[#6f7dff] bg-[#3b47d6]/30 text-[#c9d0ff] shadow-[0_0_30px_rgba(90,110,255,0.6)]' : 'border-white/25 text-white/80 hover:border-accent hover:text-champagne'
            )}
          >
            <span className={cn('relative h-5 w-9 rounded-full transition-colors', uv ? 'bg-[#6f7dff]' : 'bg-white/20')}>
              <span className={cn('absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all', uv ? 'left-[18px]' : 'left-0.5')} />
            </span>
            {uv ? 'UV light on' : 'Turn on UV light'}
          </button>
        </div>

        <ul className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-x-10 gap-y-12">
          {FLUORESCENCE.map((f, i) => (
            <Reveal as="li" key={f.label} variant="up" delay={i * 100} className="w-32 text-center sm:w-40">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full blur-2xl transition-opacity duration-700"
                  style={{ background: 'rgb(80,110,255)', opacity: uv ? f.glow : 0 }}
                />
                <BrilliantTop
                  id={`fl${i}`}
                  tint={uv ? mix('f4f8ff', '6f86ff', f.glow) : '#eef2f7'}
                  edge={uv ? mix('9aa3ad', '2f3fbf', f.glow) : '#9aa3ad'}
                  className="relative w-full"
                />
              </div>
              <p className="mt-5 text-[14px] uppercase tracking-[0.2em] text-white/80">{f.label}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal variant="blur" className="mx-auto mt-14 max-w-3xl text-center text-[16px] leading-relaxed text-white/65">
          Fluorescence in a diamond is how it reacts to UV light, like a blacklight. Some diamonds glow a bit (usually blue) when exposed
          to this light. Most of the time, it has no effect on how the diamond looks. In rare cases, strong fluorescence can make a diamond
          look cloudy or hazy.
        </Reveal>
      </div>
    </section>
  );
}

function CertificatesSection() {
  const [hot, setHot] = useState(null);
  const Num = ({ n }) => (
    <span
      onMouseEnter={() => setHot(n)}
      onMouseLeave={() => setHot(null)}
      className={cn(
        'grid h-5 w-5 shrink-0 cursor-default place-items-center rounded-full text-[10px] font-semibold transition-all duration-300',
        hot === n ? 'scale-125 bg-accent text-noir shadow-[0_0_14px_rgba(230,207,156,0.9)]' : 'bg-white/10 text-accent'
      )}
    >
      {n}
    </span>
  );

  return (
    <section className="relative border-y border-white/10 bg-gradient-to-b from-[#16130e] to-noir py-24">
      <div className="container">
        <SectionTitle title="Certificates" />

        <div className="mx-auto mt-14 grid max-w-6xl gap-10 lg:grid-cols-[1.25fr_1fr]">
          {/* Illustrated sample report */}
          <Reveal variant="scale" duration={1200}>
            <div className="rounded-2xl border border-accent/30 bg-[#f4ecdb] p-5 text-[#2b2416] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:p-7">
              <div className="flex items-start justify-between border-b border-[#2b2416]/20 pb-4">
                <div>
                  <p className="font-heading text-[26px] leading-none">Diamond Grading Report</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-[#2b2416]/60">Sample · for illustration</p>
                </div>
                <div className="flex items-center gap-2">
                  <Num n={19} />
                  <span className="grid h-12 w-12 grid-cols-4 gap-0.5 rounded bg-white p-1">
                    {Array.from({ length: 16 }).map((_, k) => (
                      <span key={k} className={(k * 7) % 3 ? 'bg-[#2b2416]' : 'bg-transparent'} />
                    ))}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid gap-5 sm:grid-cols-[1.3fr_1fr]">
                <ul className="space-y-1.5 text-[12px]">
                  {REPORT_ROWS.map(([k, v], i) => (
                    <li key={k} className={cn('flex items-center gap-2 rounded px-1 transition-colors', hot === i + 1 && 'bg-accent/25')}>
                      <Num n={i + 1} />
                      <span className="text-[#2b2416]/70">{k}</span>
                      <span className="flex-1 border-b border-dotted border-[#2b2416]/30" />
                      <span className="font-medium">{v}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-4">
                  <div className={cn('rounded-lg border border-[#2b2416]/15 p-3 transition-colors', hot === 15 && 'bg-accent/25')}>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#2b2416]/60">
                      <Num n={15} /> Proportions
                    </div>
                    <svg viewBox="-60 -25 120 75" className="mt-2 w-full" aria-hidden="true">
                      <path d={profilePaths({ table: 56, crown: 16, pav: 43 }).outline} fill="none" stroke="#2b2416" strokeWidth="1" />
                      <path d={profilePaths({ table: 56, crown: 16, pav: 43 }).facets} fill="none" stroke="#2b2416" strokeWidth="0.4" opacity="0.6" />
                    </svg>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[9px] uppercase tracking-[0.15em] text-[#2b2416]/60">
                    {[16, 17, 18].map((n, k) => (
                      <div key={n} className={cn('rounded-lg border border-[#2b2416]/15 p-2 transition-colors', hot === n && 'bg-accent/25')}>
                        <div className="flex justify-center">
                          <Num n={n} />
                        </div>
                        <p className="mt-1">{['Color', 'Clarity', 'Cut'][k]} scale</p>
                        <div className="mx-auto mt-2 h-14 w-2 rounded-full bg-gradient-to-b from-white to-[#c9a96a]" />
                      </div>
                    ))}
                  </div>
                  <div className={cn('flex items-center gap-2 rounded-lg border border-[#2b2416]/15 p-3 text-[10px] uppercase tracking-[0.2em] text-[#2b2416]/60 transition-colors', hot === 20 && 'bg-accent/25')}>
                    <Num n={20} /> Security features
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Numbered explanations: hover to light up the matching marker */}
          <ol className="space-y-1">
            {REPORT_POINTS.map(([title, text], i) => (
              <Reveal as="li" key={title} variant="right" delay={Math.min(i, 10) * 40} threshold={0.05}>
                <button
                  onMouseEnter={() => setHot(i + 1)}
                  onMouseLeave={() => setHot(null)}
                  onFocus={() => setHot(i + 1)}
                  onBlur={() => setHot(null)}
                  className={cn('flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors', hot === i + 1 ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]')}
                >
                  <span className={cn('mt-0.5 w-6 shrink-0 font-heading text-[18px] leading-none transition-colors', hot === i + 1 ? 'text-champagne' : 'text-accent/70')}>{i + 1}</span>
                  <span className="text-[14px] leading-snug text-white/70">
                    <span className="text-white">{title}</span> – {text}
                  </span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function NotAllEqualSection() {
  const [tone, setTone] = useState(TONES[0]);
  return (
    <section className="py-24 lg:py-32">
      <div className="container">
        <div className="text-center">
          <GoldRule />
          <SplitText as="h2" className="text-[clamp(34px,4vw,56px)] font-light leading-[1.1]" parts={['But not all diamonds are equal… ', { br: true }, { t: 'Even if they have the same grade', c: 'italic text-gold-shimmer' }]} />
        </div>

        <ul className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-12">
          {COMPARE.map((d, i) => (
            <Reveal as="li" key={d.title} variant="up" delay={(i % 2) * 150} className="text-center">
              <p className="font-heading text-[clamp(18px,2vw,26px)] text-white">{d.title}</p>
              <div className="group mx-auto mt-6 w-36 sm:w-44">
                <BrilliantTop id={`cmp${i}`} tint={d.tint} edge={d.edge} haze={d.haze} className="w-full transition-transform duration-700 group-hover:rotate-[30deg] group-hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal variant="blur" className="mx-auto mt-16 max-w-3xl text-center text-[16px] leading-relaxed text-white/65">
          Some diamonds look great on paper but appear dark, hazy, or dull in person. This is often because of Brown, Honey, or Milky
          tones, which aren't shown on the GIA or IGI report.
        </Reveal>

        {/* Try the tones on one diamond */}
        <Reveal variant="scale" className="mx-auto mt-12 max-w-3xl">
          <GlowCard className="grid items-center gap-8 bg-noir-50 p-8 md:grid-cols-[200px_1fr]">
            <div className="relative mx-auto w-44">
              <BrilliantTop id="tone" tint={tone.tint} edge={tone.edge} haze={tone.haze} className="w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-transform duration-700 hover:rotate-[30deg]" />
              <Sparkles always spots={GLINT_SPOTS} />
            </div>
            <div className="relative">
              <div className="flex flex-wrap gap-2">
                {TONES.map((t) => (
                  <button
                    key={t.key}
                    onMouseEnter={() => setTone(t)}
                    onClick={() => setTone(t)}
                    className={cn(
                      'rounded-full border px-5 py-2 text-[12px] uppercase tracking-[0.18em] transition-all duration-300',
                      tone.key === t.key ? 'border-accent bg-accent text-noir' : 'border-white/15 text-white/70 hover:border-accent/50'
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <p key={tone.key} className="mt-5 animate-fade-up font-heading text-[26px] italic text-champagne">
                {tone.text}
              </p>
            </div>
          </GlowCard>
        </Reveal>

        <Reveal variant="up" className="mt-14 text-center">
          <LuxeButton to="/contact">Talk to a Diamond Specialist</LuxeButton>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Education() {
  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <Hero />
      <CnbcVideo />
      <section className="pt-10 text-center">
        <SplitText as="h2" className="text-[clamp(40px,5vw,72px)] font-light leading-none" parts={['All about ', { t: '4Cs', c: 'italic text-gold-shimmer' }]} />
      </section>
      <div className="mt-10">
        <FourCsNav />
      </div>
      <ColorSection />
      <CutSection />
      <ClaritySection />
      <CaratSection />
      <ShapesSection />
      <FluorescenceSection />
      <CertificatesSection />
      <NotAllEqualSection />
    </div>
  );
}
