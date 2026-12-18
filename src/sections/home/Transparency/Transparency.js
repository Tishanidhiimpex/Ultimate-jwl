import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import useInView from '../../../components/motion/useInView';
import { cn } from '../../../utils/helpers';

// Three home sections about buying direct: "How it works" (the supply chain we
// skip), "Ultimate Transparency" (our four values) and the Instagram feed.

/* ---------- Line icons (drawn in the same thin gold stroke) ---------- */
const svg = (children) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 fill-none stroke-current stroke-[1.3] [stroke-linejoin:round]">
    {children}
  </svg>
);

const ICONS = {
  // Rough stone straight from the mine
  source: svg(<><path d="M10 20 18 9l15 2 7 12-6 14-17 2-8-10z" /><path d="M18 9l4 13 11-11M22 22l-12-2M22 22l12 15M22 22l-5 17M22 22l18 1" /></>),
  // Diamond under the cutting wheel
  cutter: svg(<><path d="M20 5h8M24 5v7M17 12h14" /><path d="M14 22h20l5 6-15 15L9 28z" /><path d="M9 28h30M19 22l-2 6 7 15 7-15-2-6" /></>),
  // Warehouse
  wholesaler: svg(<><path d="M6 40V18l18-10 18 10v22" /><path d="M13 40V24h22v16M13 30h22M13 35h22" /></>),
  // Price tag
  retail: svg(<><path d="M24 6h15v15L21 39 6 24z" /><circle cx="32" cy="13" r="2.5" /><path d="M17 25a4 4 0 1 1 6 3.5" /></>),
  // Diamond heart (our own retail)
  ultimate: svg(<><path d="M24 41 7 23a8 8 0 0 1 0-11 8 8 0 0 1 11 0l6 6 6-6a8 8 0 0 1 11 11z" /><path d="M7 17h34M16 10l4 7 4-8 4 8 4-7M20 17l4 24 4-24" /></>),
  // Values
  legacy: svg(<><path d="M12 6h18l6 6v30H12z" /><path d="M30 6v6h6M17 18h14M17 23h14M17 28h8" /><circle cx="30" cy="34" r="4" /></>),
  transparency: svg(<><circle cx="19" cy="21" r="11" /><circle cx="29" cy="28" r="11" strokeDasharray="3 3" /></>),
  custom: svg(<><path d="M10 20 18 9l15 2 7 12-6 14-17 2-8-10z" /><path d="M18 9l4 13 11-11M22 22l-12-2M22 22l12 15M22 22l-5 17" /></>),
  ethical: svg(<><circle cx="24" cy="10" r="2" /><circle cx="12" cy="22" r="2" /><circle cx="36" cy="22" r="2" /><circle cx="24" cy="26" r="2" /><circle cx="16" cy="38" r="2" /><circle cx="32" cy="38" r="2" /><path d="M24 12v12M22.5 11.5l-9 9M25.5 11.5l9 9M14 22h8M26 22h8M23 28l-6 8.5M25 28l6 8.5M18 38h12" /></>),
};

/* ---------- How it works ---------- */
const TRADITIONAL = [
  { icon: 'cutter', label: 'Diamond Cutter' },
  { icon: 'wholesaler', label: 'Wholesaler' },
  { icon: 'retail', label: 'Traditional Retail' },
];

function Step({ icon, label, tone = 'line' }) {
  const ring = {
    line: 'border-accent/50 text-champagne',
    ultimate: 'border-accent bg-champagne text-noir',
    high: 'border-red-500/70 text-red-400',
    low: 'border-emerald-500/70 text-emerald-400',
  }[tone];
  return (
    <div className="flex w-24 shrink-0 flex-col items-center text-center sm:w-28">
      <span className={`grid h-20 w-20 place-items-center rounded-full border transition-transform duration-500 hover:scale-105 sm:h-24 sm:w-24 ${ring}`}>
        {icon === '$$' || icon === '$' ? <span className="font-heading text-[34px] leading-none">{icon}</span> : ICONS[icon]}
      </span>
      <span className="mt-4 text-[12px] tracking-[0.08em] text-white/70">{label}</span>
    </div>
  );
}

const Arrow = ({ className = '' }) => (
  <span className={`mt-10 flex h-px min-w-6 flex-1 items-center bg-accent/40 sm:mt-12 ${className}`}>
    <span className="ml-auto h-2 w-2 -translate-x-px rotate-45 border-r border-t border-accent/60" />
  </span>
);

export function HowItWorks() {
  return (
    <section className="relative border-t border-white/10 py-20 lg:py-28">
      <div className="container">
        {/* Skip retail markups */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="fade" className="flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            Buy Direct
            <span className="h-px w-10 bg-accent" />
          </Reveal>
          <SplitText
            as="h2"
            className="mt-5 text-[clamp(34px,4vw,54px)] font-light leading-[1.08]"
            parts={['Skip Retail & ', { t: 'Third-Party', c: 'italic text-gold-shimmer' }, ' Markups']}
          />
          <Reveal as="p" variant="blur" delay={200} className="mt-6 text-[15px] leading-relaxed text-white/65">
            Since 1959 we&apos;ve provided natural and lab-grown diamonds to the world&apos;s largest retailers and third-party
            platforms. Purchase straight from the source - that&apos;s us - and access the best prices, guaranteed.
          </Reveal>
        </div>

        {/* Supply chain diagram */}
        <Reveal variant="up" delay={150} className="mt-16 text-center">
          <h3 className="text-[13px] font-semibold uppercase tracking-wide4 text-champagne">How It Works</h3>
        </Reveal>

        <div className="no-scrollbar mt-10 overflow-x-auto pb-2">
          <div className="mx-auto flex min-w-[720px] max-w-4xl items-center gap-4">
            <Reveal variant="left">
              <Step icon="source" label="Source" />
            </Reveal>

            {/* Branch lines to the two routes */}
            {/* Lines run from the middle to the centre of each route's circles */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="w-16 shrink-0 self-stretch stroke-accent/50">
              <path d="M0 42 100 15M0 42 100 73" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>

            <div className="flex flex-1 flex-col gap-10">
              {/* Traditional route: three markups before it reaches you */}
              <Reveal variant="right" delay={150} className="flex items-start gap-3">
                {TRADITIONAL.map((s) => (
                  <Fragment key={s.label}>
                    <Step {...s} />
                    <Arrow />
                  </Fragment>
                ))}
                <Step icon="$$" label="You" tone="high" />
              </Reveal>

              {/* Ultimate route: straight to you */}
              <Reveal variant="right" delay={350} className="flex items-start gap-3">
                <Step icon="ultimate" label="Ultimate Retail" tone="ultimate" />
                <Arrow className="max-w-[260px]" />
                <Step icon="$" label="You" tone="low" />
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal variant="up" delay={300} className="mt-14 flex justify-center">
          <Link
            to="/about"
            className="border border-white/40 px-14 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-noir"
          >
            Learn More
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Ultimate Transparency ---------- */
const VALUES = [
  {
    key: 'legacy',
    title: 'Legacy',
    text: 'Family-run since 1959. For decades we supplied the world\u2019s largest retailers; now that same source sells straight to you.',
  },
  {
    key: 'transparency',
    title: 'Transparency',
    text: 'Every stone comes with its grading report and a clear breakdown of what you pay for. No hidden markups, no guesswork.',
  },
  {
    key: 'custom',
    title: 'Custom',
    text: 'Choose the diamond, the setting and the metal. Our jewelers make it to order, so the piece is entirely yours.',
  },
  {
    key: 'ethical',
    title: 'Ethical',
    text: 'Natural and lab-grown diamonds from responsible, conflict-free sources, traced from the cutter to your hand.',
  },
];
const VALUE_MS = 4500; // time each value stays open before the next

// Round emblem. Outer ring: the four values in small letters, the active one in
// gold. On the dashed orbit sit one node per value; the orbit turns so the active
// node always comes to the top. Centre: the active value's icon and name.
// `turn` counts every step taken, so the orbit keeps turning one way (no spin back).
function Emblem({ turn, onSelect, paused }) {
  const active = turn % VALUES.length;
  const step = 360 / VALUES.length;
  const [ref, inView] = useInView({ threshold: 0.3 });

  // Desktop: the emblem tilts a little toward the mouse
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${x * 14}deg`);
    e.currentTarget.style.setProperty('--rx', `${-y * 14}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };
  // Entrance: each layer grows out from the centre, one after another
  const grow = (delay) => ({
    className: cn('transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]', inView ? 'scale-100 opacity-100' : 'scale-50 opacity-0'),
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <div
      ref={ref}
      onMouseMove={tilt}
      onMouseLeave={untilt}
      className="relative mx-auto aspect-square w-full max-w-[380px] transition-transform duration-500 ease-out"
      style={{ transform: 'perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
    >
      {/* Soft glow behind the centre, breathing */}
      <span className="absolute inset-[22%] animate-pulse rounded-full bg-accent/20 blur-3xl" />

      {/* Ring of words, turning slowly */}
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className={cn('absolute inset-0 h-full w-full animate-[spin_60s_linear_infinite] transition-opacity duration-[1500ms]', inView ? 'opacity-100' : 'opacity-0')}
        style={{ transitionDelay: '600ms' }}
      >
        <defs>
          <path id="values-ring" d="M50 50m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text className="text-[3.4px] font-medium uppercase">
          <textPath href="#values-ring" textLength="288" lengthAdjust="spacing">
            {VALUES.map((v, i) => (
              <tspan key={v.key} className={cn('transition-[fill] duration-700', i === active ? 'fill-accent' : 'fill-white/25')}>
                {`${v.title} \u2726 `}
              </tspan>
            ))}
          </textPath>
        </text>
      </svg>
      <span {...grow(200)} className={cn(grow(200).className, 'absolute inset-[7%] rounded-full border border-white/5')} />

      {/* Orbit, with a gold arc that fills while the value is open (in step with the list) */}
      <span {...grow(100)} className={cn(grow(100).className, 'absolute inset-[14%] rounded-full border border-dashed border-accent/25')} />
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-[14%] h-[72%] w-[72%] -rotate-90">
        <circle
          key={`arc-${turn}`}
          cx="50"
          cy="50"
          r="49.6"
          pathLength="1"
          strokeDasharray="1"
          className={cn('fill-none stroke-accent stroke-[0.8]', inView ? 'animate-draw' : 'opacity-0')}
          style={{ animationDuration: `${VALUE_MS}ms`, animationTimingFunction: 'linear', animationPlayState: paused ? 'paused' : 'running', strokeDashoffset: 1 }}
        />
      </svg>

      {/* Gold pulse out from the centre each time the value changes */}
      <span
        key={`pulse-${turn}`}
        className="pointer-events-none absolute inset-[29%] animate-[ping_1.4s_cubic-bezier(0,0,0.2,1)_1] rounded-full border border-accent/70"
      />

      <div
        className="absolute inset-[14%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `rotate(${-turn * step}deg)` }}
      >
        {VALUES.map((v, i) => {
          const on = i === active;
          return (
            <div key={v.key} className="absolute inset-0" style={{ transform: `rotate(${i * step}deg)` }}>
              <button
                onClick={() => onSelect(i)}
                aria-label={v.title}
                style={{ transitionDelay: `${500 + i * 140}ms` }}
                className={cn(
                  'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                  inView ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                )}
              >
                {/* Counter-turn so the icon stays upright */}
                <span
                  className={cn(
                    'grid h-12 w-12 place-items-center rounded-full border transition-all duration-700 [&_svg]:h-6 [&_svg]:w-6',
                    on
                      ? 'scale-110 border-accent bg-accent text-noir shadow-[0_0_24px_4px_rgba(184,151,90,0.45)]'
                      : 'border-white/15 bg-noir-50 text-white/55 hover:border-accent/60 hover:text-champagne'
                  )}
                  style={{ transform: `rotate(${turn * step - i * step}deg)` }}
                >
                  {ICONS[v.key]}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Centre disc: gold edge, dark face */}
      <div
        style={grow(0).style}
        className={cn(grow(0).className, 'absolute inset-[29%] rounded-full bg-gradient-to-br from-champagne via-accent/50 to-white/5 p-px shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]')}
      >
        <div className="grid h-full w-full place-items-center rounded-full bg-gradient-to-b from-noir-100 to-noir text-center">
          {/* New value: the icon draws itself line by line (draw-icon in App.css) */}
          <div key={turn} className="draw-icon flex animate-fade-up-slow flex-col items-center text-accent [&_svg]:h-14 [&_svg]:w-14">
            {ICONS[VALUES[active].key]}
            <span className="mt-3 font-heading text-[22px] font-light leading-none text-white">{VALUES[active].title}</span>
            <span className="mt-2 text-[10px] font-medium tracking-[0.3em] text-accent/80">
              0{active + 1} / 0{VALUES.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Transparency() {
  const [turn, setTurn] = useState(0);
  const active = turn % VALUES.length;
  const [paused, setPaused] = useState(false);
  const next = () => setTurn((t) => t + 1);
  // Jump forward to value i (the orbit keeps turning the same way)
  const select = (i) => setTurn((t) => t + ((i - (t % VALUES.length) + VALUES.length) % VALUES.length));

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-noir-50 py-16 lg:py-20">
      {/* Faint outlined word behind the section */}
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -bottom-8 right-0 select-none font-heading text-[18vw] italic leading-none opacity-40"
      >
        Trust
      </span>

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            What We Stand For
          </Reveal>
          <SplitText
            as="h2"
            className="mt-5 text-[clamp(34px,4vw,54px)] font-light leading-[1.08]"
            parts={['Ultimate ', { t: 'Transparency', c: 'italic text-gold-shimmer' }]}
          />
          <Reveal as="p" variant="blur" delay={200} className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60">
            You deserve radical transparency every step of the way. We&apos;ll tell you everything the Diamond Industry
            doesn&apos;t want you to know. &ldquo;Trust Us&rdquo; is a thing of the past - instead, let us show you how the
            diamond industry works, and why we&apos;re the most cost efficient.
          </Reveal>

          {/* Values as tabs: moving on by themselves, hover pauses, click to pick */}
          <Reveal variant="up" delay={300} className="mt-9" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div role="tablist" className="grid grid-cols-4 gap-2 sm:gap-3">
              {VALUES.map((v, i) => {
                const on = i === active;
                return (
                  <button
                    key={v.key}
                    role="tab"
                    aria-selected={on}
                    onClick={() => select(i)}
                    className={cn(
                      'group relative flex flex-col items-center gap-2.5 overflow-hidden rounded-xl border px-2 pb-4 pt-4 transition-all duration-500',
                      on ? 'border-accent/50 bg-accent/[0.07]' : 'border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-full transition-all duration-500 [&_svg]:h-6 [&_svg]:w-6',
                        on ? 'bg-accent text-noir shadow-[0_0_20px_2px_rgba(184,151,90,0.35)]' : 'bg-white/5 text-white/55 group-hover:text-champagne'
                      )}
                    >
                      {ICONS[v.key]}
                    </span>
                    <span className={cn('font-heading text-[16px] leading-none transition-colors duration-500 sm:text-[18px]', on ? 'text-white' : 'text-white/50')}>
                      {v.title}
                    </span>
                    {/* Gold line fills while this value is shown, then the next one opens */}
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/5">
                      {on && (
                        <span
                          key={`bar-${turn}`}
                          onAnimationEnd={next}
                          style={{ animationDuration: `${VALUE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                          className="block h-full animate-progress bg-accent"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Description of the active value */}
            <p key={turn} role="tabpanel" className="mt-5 min-h-[48px] max-w-lg animate-fade-up-slow text-[14px] leading-relaxed text-white/65">
              <span className="mr-2 font-heading italic text-accent">0{active + 1}</span>
              {VALUES[active].text}
            </p>
          </Reveal>

          <Reveal variant="up" delay={400}>
            <Link to="/about" className="group mt-7 inline-flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-champagne">
              <span className="h-px w-14 bg-champagne/70 transition-all duration-500 group-hover:w-20 group-hover:bg-accent" />
              Read More
            </Link>
          </Reveal>
        </div>

        <Reveal variant="fade" delay={100}>
          <Emblem turn={turn} onSelect={select} paused={paused} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Follow us on Instagram ---------- */
const INSTAGRAM = {
  handle: 'ultimatediamondco',
  name: 'Ultimate Diamond Co.',
  followers: '34K followers',
  posts: '666 posts',
  url: 'https://www.instagram.com/ultimatediamondco/',
};

// Cover frames of the latest reels (public/img/ig), saved from the profile on 2026-12-17.
// Swap these by hand for newer posts; a live feed needs an Instagram API token.
const POSTS = [
  { src: '/img/ig/post-1.webp', caption: 'One of one, and literally out of this world: a Daytona with a genuine meteorite dial.' },
  { src: '/img/ig/post-2.webp', caption: 'The perfect engagement ring starts with the shape that reflects her style. Which would you choose?' },
  { src: '/img/ig/post-3.webp', caption: 'Building the ultimate Rolex collection? Five timepieces worth having on your radar.' },
  { src: '/img/ig/post-4.webp', caption: 'We blind-ranked the diamond cuts. Did your favorite deserve a higher spot?' },
  { src: '/img/ig/post-5.webp', caption: 'Datejust or Day-Date: two iconic Rolex models, two different statements.' },
  { src: '/img/ig/post-6.webp', caption: "An old mine cut moval. It doesn't get much cooler than that." },
];

export function InstagramFeed() {
  return (
    <section className="relative border-t border-white/10 py-20 lg:py-24">
      <div className="container">
        {/* Heading on the left, profile + follow button on the right */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
              <span className="h-px w-10 bg-accent" />@{INSTAGRAM.handle}
            </Reveal>
            <SplitText
              as="h2"
              className="mt-5 text-[clamp(34px,4vw,54px)] font-light leading-[1.08]"
              parts={['Follow Us on ', { t: 'Instagram', c: 'italic text-gold-shimmer' }]}
            />
            <Reveal as="p" variant="blur" delay={200} className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
              Reels from the counter: new pieces, watch talk and the questions our clients ask us.
            </Reveal>
          </div>

          <Reveal variant="up" delay={250} className="flex items-center gap-5">
            <a href={INSTAGRAM.url} target="_blank" rel="noreferrer" className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-tr from-accent-dark via-accent to-champagne p-[1.5px]">
                <span className="grid h-full w-full place-items-center rounded-full bg-noir text-accent">
                  <Icon name="diamond" size={20} />
                </span>
              </span>
              <span className="leading-tight">
                <span className="block text-[14px] text-white">{INSTAGRAM.name}</span>
                <span className="mt-1 block text-[12px] text-white/45">
                  {INSTAGRAM.followers} · {INSTAGRAM.posts}
                </span>
              </span>
            </a>
            <a
              href={INSTAGRAM.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-noir"
            >
              <Icon name="instagram" size={15} />
              Follow
            </a>
          </Reveal>
        </div>

      </div>

      {/* Reels: six tall covers in a row, wider than the text column so they show
          large; on phones and tablets the row scrolls sideways */}
      <div className="mx-auto mt-12 max-w-[1600px] lg:px-10">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0">
          {POSTS.map(({ src, caption }, i) => (
            <Reveal key={src} variant="up" delay={i * 90} className="w-[62%] shrink-0 snap-start sm:w-[36%] md:w-[28%] lg:w-auto">
              <a
                href={INSTAGRAM.url}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-black transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_24px_50px_-24px_rgba(184,151,90,0.45)]"
                aria-label={`${caption} (Instagram, opens in a new tab)`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                {/* Reel marker */}
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-noir">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true">
                    <path d="M8 5.5v13l10.5-6.5z" />
                  </svg>
                </span>

                {/* Caption: two lines, the full text on hover */}
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="mb-2 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
                    <Icon name="instagram" size={12} />
                    Reel
                  </span>
                  <span className="line-clamp-2 text-[13.5px] leading-snug text-white/85 transition-all duration-500 group-hover:line-clamp-none">
                    {caption}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
