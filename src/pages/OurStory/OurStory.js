import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import useInView from '../../components/motion/useInView';
import useScrollFx, { clamp01 } from '../../components/motion/useScrollFx';
import useMarqueeBoost from '../../components/motion/useMarqueeBoost';
import { CATEGORY_PHOTOS, RING_STYLE_PHOTOS } from '../../data/photos';
import { REVIEW_LINKS } from '../../constants/site';
import { cn, jewelryImage } from '../../utils/helpers';

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
const CONTACT = { email: 'hello@ultimatediamond.com', phone: '646-366-8018' };

// YouTube video "What Makes Ultimate Diamond Different": loads just before the card scrolls into view,
// plays muted (as browsers require) and loops.
const VIDEO_ID = 'RQ6M1RtwyA8';
// controls=0 hides YouTube's bar (progress line, buttons); our own sound button sits on top instead.
// enablejsapi lets the page tell the player to mute, unmute and switch captions off.
const VIDEO_URL = `https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&playsinline=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&enablejsapi=1`;

const HERO_IMAGE = jewelryImage('1534430480872-3498386e7856', 1920, 1200); // New York skyline

const PILLARS = [
  {
    tag: 'Legacy',
    title: 'Family-Owned',
    text: "We're a family business with roots going back to 1959. Our reputation is built on personal service, long-term relationships, and a genuine respect for every watch we sell.",
    icon: 'M24 6 6 20v22h36V20L24 6Zm-8 36V28h16v14M12 22l12-9 12 9',
  },
  {
    tag: 'Transparent',
    title: 'Wholesale Pricing',
    text: 'As direct wholesalers, we carry a large inventory and skip the usual layers of markup. You get better pricing, faster access, and a clearer view of what your money is really buying.',
    icon: 'M6 24 24 6h18v18L24 42 6 24Zm28-12a2 2 0 1 0 0 .1M20 28l8-8m-6 2h.1m4 4h.1',
  },
  {
    tag: 'Exclusive',
    title: 'Global Sourcing',
    text: "We work with collectors, dealers, and industry insiders. If there's a watch you're looking for, we can source it quickly and securely. No long waits. No empty promises.",
    icon: 'M24 6a18 18 0 1 0 0 36a18 18 0 1 0 0-36Zm-18 18h36M24 6c6 5 8 11 8 18s-2 13-8 18c-6-5-8-11-8-18s2-13 8-18Z',
  },
  {
    tag: 'Ethical',
    title: 'Guaranteed Authenticity',
    text: 'Every watch is verified for authenticity and quality by our in-house watchmaker. We stand behind every piece, from the movement to the case, with full confidence and care.',
    icon: 'M24 5 8 11v11c0 10 7 18 16 21 9-3 16-11 16-21V11L24 5Zm-7 19 5 5 10-10',
  },
];

const STEP_ICONS = {
  source: 'M14 16 24 8l10 8-4 18H18l-4-18Zm0 0h20M24 8l-6 8 6 18 6-18-6-8',
  siteholder: 'M14 8h14l6 6v26H14V8Zm14 0v6h6M19 22h10m-10 6h10m-10 6h6',
  manufacturer: 'M24 16a8 8 0 1 0 0 16a8 8 0 1 0 0-16Zm0-8v5m0 22v5M8 24h5m22 0h5M12.7 12.7l3.5 3.5m15.6 15.6 3.5 3.5m0-22.6-3.5 3.5M16.2 31.8l-3.5 3.5',
  wholesaler: 'M8 16 24 8l16 8v16l-16 8-16-8V16Zm0 0 16 8 16-8M24 24v16',
  retail: 'M8 22 22 8h14v14L22 36 8 22Zm22-8h.1M18 24l6-6',
  diamond: 'M14 12h20l6 8-16 18L8 20l6-8Zm-6 8h32M19 12l5 26 5-26',
  you: 'M24 8a6 6 0 1 0 0 12a6 6 0 1 0 0-12ZM12 40c0-7 5-12 12-12s12 5 12 12',
};

const OUR_PATH = [
  { label: 'Natural Source', icon: 'source' },
  { label: 'Site Holder', icon: 'siteholder' },
  { label: 'Ultimate Diamond', icon: 'diamond', highlight: true },
  { label: 'You', icon: 'you' },
];
const TRADITIONAL_PATH = [
  { label: 'Natural Source', icon: 'source' },
  { label: 'Site Holder', icon: 'siteholder' },
  { label: 'Manufacturer', icon: 'manufacturer' },
  { label: 'Wholesaler', icon: 'wholesaler' },
  { label: 'Retail', icon: 'retail' },
  { label: 'You', icon: 'you' },
];

const REVIEW_BADGES = [
  { name: 'Yelp', note: 'Five-star rated' },
  { name: 'Google', note: 'Reviews ★★★★★' },
  { name: 'BBB', note: 'A+ Accredited' },
];

const CONSULTATIONS = [
  {
    title: 'In-Store Consultation',
    text: "Try rings in-person. See diamonds up close and personal. Meet with our Diamond Specialists at our storefront in New York City's famous Diamond District.",
    cta: 'Visit In-Store',
    to: '/shop',
    badge: '19 W 47th St, NYC',
    image: CATEGORY_PHOTOS.earrings[0],
  },
  {
    title: 'Virtual Consultation',
    text: "Connect with our Diamond Specialists from anywhere. We'll walk you through every detail, answer your questions, and show you our diamonds up close, just like you were in the showroom with us.",
    cta: 'Book Appointment',
    to: '/book-an-appointment',
    badge: 'Live on video',
    image: RING_STYLE_PHOTOS.solitaire[0],
  },
];

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------
function LineIcon({ d, className, draw }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn('fill-none stroke-current stroke-[1.3]', className)} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={draw ? 0 : 1} style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.65, 0, 0.35, 1)' }} />
    </svg>
  );
}

function Eyebrow({ children, center }) {
  return (
    <Reveal variant="fade" className={cn('flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent', center && 'justify-center')}>
      <span className="h-px w-10 bg-accent" />
      {children}
      {center && <span className="h-px w-10 bg-accent" />}
    </Reveal>
  );
}

// Number that counts up once it scrolls into view
function CountUp({ from = 0, to, duration = 1800 }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(from + (to - from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, from, to, duration]);

  return <span ref={ref}>{value}</span>;
}

// Words light up one by one as the paragraph scrolls through the screen
function ScrollLitText({ text, className }) {
  const words = text.split(' ');
  const ref = useScrollFx((el, rect, vh) => {
    const p = clamp01((vh * 0.85 - rect.top) / (rect.height + vh * 0.35));
    el.style.setProperty('--sp', p.toFixed(3));
  });
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="transition-[opacity,color] duration-300" style={{ opacity: `clamp(0.15, calc(var(--sp, 1) * ${words.length + 4} - ${i}), 1)` }}>
          {w}{' '}
        </span>
      ))}
    </p>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
function Hero() {
  const ref = useScrollFx((el, rect) => el.style.setProperty('--hp', clamp01(-rect.top / rect.height).toFixed(3)));

  return (
    <section ref={ref} className="relative flex min-h-[88vh] items-end overflow-hidden bg-black pb-20 pt-40 text-white">
      <div className="absolute inset-0 will-change-transform" style={{ transform: 'translate3d(0, calc(var(--hp, 0) * 25%), 0) scale(calc(1.04 + var(--hp, 0) * 0.12))' }}>
        <img src={HERO_IMAGE} alt="New York City skyline" className="h-full w-full animate-hero-zoom object-cover grayscale contrast-125" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />

      <div className="container relative" style={{ opacity: 'calc(1 - var(--hp, 0) * 1.6)', transform: 'translate3d(0, calc(var(--hp, 0) * -100px), 0)' }}>
        <Eyebrow>Our Story · New York</Eyebrow>
        <SplitText
          as="h1"
          delay={300}
          step={80}
          className="mt-6 max-w-4xl text-[clamp(44px,7vw,100px)] font-light leading-[0.98]"
          parts={["Demystifying NYC's Famous ", { t: 'Diamond District', c: 'italic text-gold-shimmer' }]}
        />

        <Reveal variant="up" delay={1000} className="mt-12 flex flex-wrap items-end gap-x-14 gap-y-6">
          <div>
            <p className="font-heading text-[64px] font-light leading-none text-champagne md:text-[84px]">
              <CountUp from={1900} to={1959} />
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-white/55">Since — New York</p>
          </div>
          <p className="max-w-sm border-l border-accent/50 pl-5 text-[15px] leading-relaxed text-white/70">The oldest jeweler located in NYC's famous Diamond District.</p>
        </Reveal>
      </div>

      <div className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 md:flex">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/50 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-0 animate-scroll-line bg-accent" />
        </span>
      </div>
    </section>
  );
}

function ValuesMarquee() {
  const marqueeRef = useMarqueeBoost();
  const items = ['Legacy', 'Transparent', 'Exclusive', 'Ethical', 'Since 1959'];
  return (
    <section aria-hidden="true" className="relative overflow-hidden border-y border-white/10 bg-noir py-6">
      <div ref={marqueeRef} className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.concat(items).map((item, i) => (
              <li key={`${item}-${i}`} className="flex items-center gap-10 px-5">
                <span className={cn('whitespace-nowrap font-heading text-[34px] leading-none md:text-[44px]', i % 2 ? 'text-outline-gold' : 'italic text-white/85')}>{item}</span>
                <Icon name="diamond" size={14} className="text-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function HowWeStarted() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[140px]" />
      <div className="container relative grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <Eyebrow>Where It Began</Eyebrow>
          <SplitText as="h2" className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]" parts={['How We ', { t: 'Started', c: 'italic text-gold-shimmer' }]} />
          <Reveal as="p" variant="blur" delay={200} className="mt-7 max-w-md border-l border-accent/50 pl-5 text-[16px] leading-relaxed text-white/65">
            As the oldest jeweler located in NYC's famous Diamond District, we noticed more and more confusion about what's out there.
          </Reveal>
        </div>
        <ScrollLitText
          className="self-center font-heading text-[clamp(22px,2.2vw,32px)] font-light leading-[1.35] text-white"
          text="Welcome to our clear, bright world of transparent pricing, superior customer service, and above all else, diamonds without any compromise."
        />
      </div>
    </section>
  );
}

function TeamVideo() {
  // The player loads a little before the card scrolls into view and starts muted (browsers only autoplay muted).
  // A dark cover hides YouTube's loading screen until the video is really playing, then fades away.
  const [cardRef, near] = useInView({ threshold: 0, rootMargin: '600px 0px' });
  const frameRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const command = (func, args = []) => frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');

  // Listen to the player: state 1 = playing
  useEffect(() => {
    if (!near) return undefined;
    const onMessage = (e) => {
      if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return;
      let data;
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      const state = data?.event === 'onStateChange' ? data.info : data?.info?.playerState;
      // YouTube shows its play/pause buttons for ~3s after starting, so the cover stays up a little longer
      if (state === 1) setTimeout(() => setReady(true), 3200);
    };
    window.addEventListener('message', onMessage);
    // Fallback: never leave the cover up for long
    const fallback = setTimeout(() => setReady(true), 9000);
    return () => {
      window.removeEventListener('message', onMessage);
      clearTimeout(fallback);
    };
  }, [near]);

  const onFrameLoad = () => {
    // Ask the player to report its state, and switch captions off
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: VIDEO_ID }), '*');
    [400, 1200, 2500].forEach((ms) => setTimeout(() => command('unloadModule', ['captions']), ms));
  };
  const toggleSound = () => {
    if (muted) {
      command('unMute');
      command('setVolume', [100]);
    } else command('mute');
    setMuted(!muted);
  };
  const ref = useScrollFx((el, rect, vh) => {
    // Video card grows from a framed card to nearly full width as it scrolls in
    const p = clamp01((vh - rect.top) / (vh * 0.9));
    el.style.setProperty('--vp', (1 - Math.pow(1 - p, 3)).toFixed(3));
  });

  return (
    <section className="pb-4 pt-12 lg:pb-6 lg:pt-20">
      <div className="container text-center">
        <Eyebrow center>Meet Our Team</Eyebrow>
        <SplitText as="h2" className="mt-5 text-[clamp(36px,4.2vw,58px)] font-light leading-[1.05]" parts={['What Makes ', { t: 'Us', c: 'italic text-gold-shimmer' }, ' Different']} />
      </div>

      <div ref={ref} className="mx-auto mt-12 px-4" style={{ maxWidth: 'calc(900px + var(--vp, 1) * 500px)' }}>
        <div ref={cardRef} className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black">
          {near && (
            <iframe
              title="What Makes Ultimate Diamond Different"
              src={`${VIDEO_URL}&autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}`}
              allow="autoplay; encrypted-media; picture-in-picture"
              ref={frameRef}
              onLoad={onFrameLoad}
              // Slightly zoomed so YouTube's title strip and corner buttons fall outside the card
              className="pointer-events-none absolute inset-0 h-full w-full scale-[1.2]"
            />
          )}

          {/* Cover until the video plays: the storefront (the video's opening scene) drifting slowly, title and a gold loading line */}
          <div className={cn('absolute inset-0 overflow-hidden bg-noir transition-all duration-[1200ms] ease-out', ready ? 'pointer-events-none scale-105 opacity-0' : 'scale-100 opacity-100')}>
            <img src="/img/site/storefront.webp" alt="" className="absolute inset-0 h-full w-full animate-kenburns object-cover opacity-60 motion-reduce:animate-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)]" />

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-accent">
                <span className="h-px w-8 bg-accent" />
                Meet the family
              </p>
              <p className="mt-3 max-w-xl font-heading text-[clamp(26px,3.4vw,48px)] font-light leading-[1.05] text-white">
                What Makes Ultimate Diamond <span className="italic text-gold-shimmer">Different</span>
              </p>
              {/* Loading line */}
              <div className="relative mt-6 h-px w-full max-w-sm overflow-hidden bg-white/15">
                <span className="video-load-line absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-champagne to-transparent" />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-white/40">Loading film</p>
            </div>
          </div>

          {/* Sound on / off (YouTube's own controls are hidden) */}
          <button
            onClick={toggleSound}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            className={cn(
              'absolute bottom-5 right-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 py-2.5 pl-3 pr-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur transition-all duration-500 hover:border-accent hover:bg-accent hover:text-noir md:bottom-7 md:right-7',
              ready ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
            )}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              {muted ? <path d="M17 9l5 5m0-5l-5 5" /> : <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />}
            </svg>
            {muted ? 'Sound on' : 'Mute'}
          </button>
        </div>
      </div>
    </section>
  );
}

function PillarRow({ pillar, index }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const fromLeft = index % 2 === 0;

  return (
    <li ref={ref} className="relative grid gap-6 py-10 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
      {/* Node on the line, with its tag */}
      <span className="absolute left-4 top-12 -translate-x-1/2 md:left-1/2 md:top-1/2 md:-translate-y-1/2">
        <span className={cn('relative block h-3 w-3 rounded-full border border-accent bg-noir transition-all duration-700', inView && 'scale-125 bg-accent shadow-[0_0_20px_rgba(230,207,156,0.9)]')} />
      </span>
      <span
        className={cn(
          'absolute left-12 top-0 bg-noir px-2 text-[10px] uppercase tracking-[0.35em] text-accent transition-all duration-700 md:left-1/2 md:-translate-x-1/2',
          inView ? 'opacity-100' : 'opacity-0'
        )}
      >
        {pillar.tag}
      </span>

      <div
        className={cn(
          'flex items-center gap-6 transition-all duration-1000 ease-out md:justify-end md:pr-6',
          inView ? 'translate-x-0 opacity-100' : cn('opacity-0', fromLeft ? '-translate-x-12' : 'translate-x-12')
        )}
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/30 bg-black text-accent shadow-[inset_0_0_30px_rgba(184,151,90,0.15)]">
          <LineIcon d={pillar.icon} draw={inView} className="h-6 w-6" />
        </span>
        <h3 className="font-heading text-[clamp(16px,1.4vw,20px)] font-normal uppercase leading-[1.2] tracking-[0.08em] text-white md:text-right">{pillar.title}</h3>
      </div>

      <p
        className={cn(
          'self-center text-[15px] leading-relaxed text-white/65 transition-all delay-200 duration-1000 ease-out md:pl-6',
          inView ? 'translate-x-0 opacity-100' : cn('opacity-0', fromLeft ? 'translate-x-12' : '-translate-x-12')
        )}
      >
        {pillar.text}
      </p>
    </li>
  );
}

function WhatMakesUsDifferent() {
  // The gold line down the middle draws itself as you scroll through the list
  const lineRef = useScrollFx((el, rect, vh) => {
    el.style.transform = `scaleY(${clamp01((vh * 0.6 - rect.top) / rect.height).toFixed(3)})`;
  });

  return (
    <section className="relative pb-24 pt-12 lg:pb-32 lg:pt-16">
      <div className="container grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Our Difference</Eyebrow>
          <SplitText as="h2" className="mt-5 text-[clamp(40px,5vw,70px)] font-light leading-[1.02]" parts={['What Makes Us ', { t: 'Different', c: 'italic text-gold-shimmer' }]} />
        </div>
        <Reveal variant="blur" delay={200} className="space-y-5 self-end text-[16px] leading-relaxed text-white/70">
          <p>Whether you're investing in your first piece of jewelry, or preparing to propose, we want to arm you with what we have learned since 1959 about pricing, sourcing and designing.</p>
          <p>We'll share everything you need to know to be the smartest, most conscious diamond buyer you can be.</p>
        </Reveal>
      </div>

      <div className="container relative mt-20">
        <span className="absolute bottom-0 left-[calc(1.5rem+1rem)] top-0 w-px bg-white/10 md:left-1/2" />
        <span
          ref={lineRef}
          className="absolute bottom-0 left-[calc(1.5rem+1rem)] top-0 w-px origin-top bg-gradient-to-b from-accent via-champagne to-accent md:left-1/2"
          style={{ transform: 'scaleY(0)' }}
        />
        <ul className="relative">
          {PILLARS.map((p, i) => (
            <PillarRow key={p.title} pillar={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function FiveStarReviews() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <section ref={ref} className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-noir-100 to-noir py-24 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />
      <div className="container relative">
        <div className="flex justify-center gap-4 text-accent">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cn('transition-all duration-700 ease-out', inView ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-50 opacity-0')}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <Icon name="diamond" size={34} />
            </span>
          ))}
        </div>
        <SplitText
          as="h2"
          className="mt-6 text-[clamp(40px,5vw,68px)] font-light uppercase leading-none tracking-[0.06em]"
          parts={['Five Star ', { t: 'Reviews', c: 'italic text-gold-shimmer normal-case' }]}
        />

        <ul className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
          {REVIEW_BADGES.map((b, i) => (
            <li key={b.name} className={cn('transition-all duration-700 ease-out', inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0')} style={{ transitionDelay: `${600 + i * 150}ms` }}>
              <a
                href={REVIEW_LINKS[b.name]}
                aria-label={`Ultimate Diamond on ${b.name}`}
                className="group block rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:bg-white/[0.05]"
              >
                <p className="font-heading text-[40px] leading-none text-white transition-colors group-hover:text-champagne">{b.name}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-white/50">{b.note}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// One row of the price journey: steps connected by lines that draw in turn,
// with a glowing bead travelling along the finished route.
function PricePath({ title, steps, tone }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const ours = tone === 'ours';
  const stepMs = ours ? 350 : 300;

  return (
    <div ref={ref} className="py-12">
      <div className="mb-10 flex items-center justify-center gap-4">
        <h3 className={cn('font-body text-[13px] font-medium uppercase tracking-[0.3em]', ours ? 'text-accent' : 'text-white/60')}>{title}</h3>
        <span className={cn('rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.2em]', ours ? 'border-accent/60 text-accent' : 'border-white/15 text-white/45')}>
          {steps.length} steps
        </span>
      </div>

      <div className="no-scrollbar -mx-6 overflow-x-auto px-6">
        <ol className="relative mx-auto flex min-w-max items-start justify-center">
          {steps.map((step, i) => (
            <li key={step.label} className="flex items-start">
              <div className="flex w-28 flex-col items-center text-center md:w-32">
                <span
                  className={cn(
                    'relative grid h-20 w-20 place-items-center rounded-full border transition-all duration-700 ease-out',
                    step.highlight ? 'border-accent/70 bg-gradient-to-br from-accent via-accent-dark to-[#6e5528] text-noir shadow-[0_0_28px_-8px_rgba(184,151,90,0.7)]' : 'border-white/25 bg-black text-white/80',
                    inView ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                  )}
                  style={{ transitionDelay: `${i * stepMs}ms` }}
                >
                  {step.highlight && inView && <span className="absolute inset-0 animate-ping rounded-full border border-accent/40" />}
                  <LineIcon d={STEP_ICONS[step.icon]} draw={inView} className="h-9 w-9" />
                </span>
                <span
                  className={cn(
                    'mt-4 text-[11px] uppercase tracking-[0.2em] transition-opacity duration-700',
                    step.highlight ? 'font-medium text-accent' : 'text-white/60',
                    inView ? 'opacity-100' : 'opacity-0'
                  )}
                  style={{ transitionDelay: `${i * stepMs + 200}ms` }}
                >
                  {step.label}
                </span>
              </div>

              {i < steps.length - 1 && (
                <span className="relative mt-10 h-px w-10 overflow-hidden bg-white/10 md:w-20">
                  <span
                    className={cn('absolute inset-0 origin-left transition-transform duration-500 ease-out', ours ? 'bg-accent' : 'bg-white/40', inView ? 'scale-x-100' : 'scale-x-0')}
                    style={{ transitionDelay: `${i * stepMs + stepMs / 2}ms` }}
                  />
                  {/* bead travelling along the connector */}
                  {inView && (
                    <span
                      className={cn('absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full', ours ? 'bg-accent shadow-[0_0_8px_rgba(184,151,90,0.9)]' : 'bg-white/60')}
                      style={{ animation: `bead ${ours ? 1.4 : 2.2}s linear ${steps.length * stepMs + i * 200}ms infinite` }}
                    />
                  )}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function PriceJourney() {
  return (
    <section className="relative pb-10 pt-24 lg:pb-12 lg:pt-32">
      <div className="container text-center">
        <Eyebrow center>Wholesale, Explained</Eyebrow>
        <SplitText as="h2" className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]" parts={['Change the way you ', { t: 'shop diamonds', c: 'italic text-gold-shimmer' }]} />
        <Reveal as="p" variant="blur" delay={200} className="mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-white/65">
          NYC's Diamond District is famous for selling diamonds at wholesale prices. But it's also infamous for dishonest deals and false advertising. Allow us to demystify the district for you.
        </Reveal>
      </div>

      <div className="container mt-12">
        <div className="mx-auto max-w-5xl divide-y divide-white/10 border-y border-white/10">
          <PricePath title="Our Price" steps={OUR_PATH} tone="ours" />
          <PricePath title="Traditional Retail" steps={TRADITIONAL_PATH} tone="traditional" />
        </div>
      </div>
    </section>
  );
}

// Message box: grows with its text instead of starting tall
const growToFit = (e) => {
  e.target.style.height = 'auto';
  e.target.style.height = `${e.target.scrollHeight}px`;
};

function Field({ id, label, type = 'text', textarea, full }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label htmlFor={id} className={cn('group relative block', full && 'sm:col-span-2')}>
      <Tag
        id={id}
        name={id}
        type={textarea ? undefined : type}
        // One line like the other fields; the message box grows as you type
        rows={textarea ? 1 : undefined}
        onInput={textarea ? growToFit : undefined}
        placeholder=" "
        className="peer block max-h-60 w-full resize-none overflow-y-auto border-b border-white/20 bg-transparent pb-3 pt-6 text-[15px] text-white outline-none transition-colors placeholder:text-transparent focus:border-transparent"
      />
      <span className="pointer-events-none absolute left-0 top-6 origin-left text-[13px] uppercase tracking-[0.18em] text-white/50 transition-all duration-300 peer-focus:top-0 peer-focus:scale-[0.8] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-[0.8]">
        {label}
      </span>
      {/* gold underline grows from the centre on focus */}
      <span className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-gradient-to-r from-accent via-champagne to-accent transition-transform duration-500 peer-focus:scale-x-100" />
    </label>
  );
}

// ---------------------------------------------------------------------------
// Diamond specialists: photo grid above the consultation form.
// Photos live in public/img/team/ (add or remove entries below to change the grid). Photos that are missing are skipped; with none, the section hides.
// ---------------------------------------------------------------------------
const SPECIALISTS = ['specialist-1.jpg', 'specialist-2.webp', 'specialist-3.webp', 'specialist-4.webp', 'specialist-5.webp', 'specialist-6.webp'].map((file) => ({
  image: `/img/team/${file}`,
  alt: 'Ultimate Diamond specialist',
}));

function Specialists() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const [missing, setMissing] = useState([]);
  const shown = SPECIALISTS.filter((p) => !missing.includes(p.image));
  if (!shown.length) return null;

  return (
    <section className="pb-6 pt-16 lg:pt-20">
      <div className="container text-center">
        <Eyebrow center>The People Behind Every Piece</Eyebrow>
        <SplitText as="h2" className="mt-5 text-[clamp(34px,4vw,54px)] font-light leading-[1.05]" parts={['Meet our ', { t: 'Diamond Specialists', c: 'italic text-gold-shimmer' }]} />
      </div>

      {/* group/grid: hovering one photo dims the others */}
      <ul ref={ref} className="group/grid mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 px-5 sm:px-8 md:grid-cols-3 md:gap-6">
        {shown.map((p, i) => (
          <li key={p.image} className="[perspective:1400px]">
            {/* Flip card: starts turned away (gold diamond side) and turns round to show the photo */}
            <div
              className="relative aspect-square transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
              style={{ transform: inView ? 'rotateY(0deg)' : 'rotateY(-180deg)', transitionDelay: `${i * 160}ms` }}
            >
              {/* Front: the photo */}
              <figure className="group absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-noir-50 transition-all duration-500 ease-out [backface-visibility:hidden] group-hover/grid:scale-[0.97] group-hover/grid:opacity-45 group-hover/grid:grayscale hover:!-translate-y-2 hover:!scale-[1.03] hover:!opacity-100 hover:!grayscale-0 hover:border-accent/70 hover:shadow-[0_35px_70px_-25px_rgba(184,151,90,0.75)]">
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  onError={() => setMissing((m) => [...m, p.image])}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-champagne/0 transition-all duration-500 group-hover:ring-champagne/40" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-4 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-champagne to-transparent transition-all duration-700 group-hover:w-2/3" />
              </figure>

              {/* Back: dark card with a gold diamond, seen before it turns */}
              <div className="absolute inset-0 grid place-items-center rounded-2xl border border-accent/30 bg-gradient-to-br from-noir-100 via-noir to-black [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-accent/50 text-accent shadow-[0_0_30px_-6px_rgba(184,151,90,0.7)]">
                  <Icon name="diamond" size={24} />
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpecialistForm() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    // TODO: send the form to your email/CRM service
    setSent(true);
  };

  return (
    <section className="relative pb-24 pt-6 lg:pb-28 lg:pt-8">
      <div className="container">
        <Reveal variant="scale" duration={1200}>
          <div className="glow-border mx-auto max-w-4xl rounded-3xl bg-white/10">
            <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-noir-50 px-6 py-14 md:px-14">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" />
              <div className="relative text-center">
                <Eyebrow center>Book a Consultation</Eyebrow>
                <SplitText as="h2" className="mt-5 text-[clamp(34px,4vw,54px)] font-light leading-[1.05]" parts={['Meet with our ', { t: 'Diamond Specialist', c: 'italic text-gold-shimmer' }]} />
                <p className="mt-4 text-[14px] text-white/60">
                  <a href={`mailto:${CONTACT.email}`} className="text-white underline decoration-accent/60 underline-offset-4 hover:text-champagne">
                    {CONTACT.email}
                  </a>{' '}
                  or call{' '}
                  <a href={`tel:${CONTACT.phone.replace(/-/g, '')}`} className="text-white underline decoration-accent/60 underline-offset-4 hover:text-champagne">
                    {CONTACT.phone}
                  </a>
                </p>
              </div>

              {sent ? (
                <p className="relative mx-auto mt-12 flex max-w-md animate-fade-up items-center justify-center gap-3 rounded-full border border-accent/50 bg-accent/10 px-6 py-4 text-champagne">
                  <Icon name="check" size={18} strokeWidth="2" /> Thank you! A specialist will be in touch shortly.
                </p>
              ) : (
                <form onSubmit={submit} className="relative mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  <Field id="first-name" label="First Name" />
                  <Field id="last-name" label="Last Name" />
                  <Field id="email" label="Email" type="email" />
                  <Field id="phone" label="Phone Number" type="tel" />
                  <Field id="heard" label="How did you hear about us?" full />
                  <Field id="message" label="How can we help you?" textarea full />
                  <div className="text-center sm:col-span-2">
                    <LuxeButton type="submit" className="mt-4 px-12">
                      Send
                    </LuxeButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Cursor spotlight + a gentle 3D tilt toward the cursor
const tiltMove = (e) => {
  trackSpot(e);
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
  el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 7}deg`);
};
const tiltLeave = (e) => {
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
};

// Compact card: photo on the left, words on the right. Slides in from its own side,
// tilts toward the cursor, a gold light follows the mouse and a shine sweeps across on hover.
function ConsultationCard({ c, index }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const fromLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={cn('h-full transition-all duration-1000 ease-out', inView ? 'translate-x-0 opacity-100 blur-0' : cn('opacity-0 blur-[6px]', fromLeft ? '-translate-x-16' : 'translate-x-16'))}
      style={{ transitionDelay: `${index * 180}ms` }}
    >
      <Link
        to={c.to}
        onMouseMove={tiltMove}
        onMouseLeave={tiltLeave}
        className="glow-border group block h-full rounded-3xl bg-white/10 transition-transform duration-300 ease-out [transform:perspective(1100px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
      >
        <article className="relative flex h-full min-h-[260px] overflow-hidden rounded-[calc(1.5rem-1px)] bg-noir-50">
          {/* Photo: fills the left side top to bottom and fades into the card */}
          <div className="relative w-[40%] shrink-0 overflow-hidden bg-black">
            <img
              src={c.image}
              alt=""
              loading="lazy"
              className={cn('absolute inset-0 h-full w-full object-contain transition-transform duration-[1400ms] ease-out group-hover:scale-110', inView ? 'scale-100' : 'scale-125')}
            />
            <span className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-r from-transparent to-noir-50" />
            <Sparkles />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.25em] text-accent backdrop-blur">0{index + 1}</span>
          </div>

          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: spotlight(0.12, 380) }} />
          {/* Shine that sweeps across the card on hover */}
          <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-all duration-1000 ease-out group-hover:left-[130%]" />

          {/* Words: same layout in both cards, the button sits on the bottom line */}
          <div className="relative flex min-w-0 flex-1 flex-col py-7 pl-2 pr-7 sm:pl-4">
            <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {c.badge}
            </span>
            {/* Two lines in both cards: "In-Store" / "Consultation" */}
            <h3 className="mt-3 font-heading text-[clamp(22px,2vw,28px)] font-light uppercase leading-[1.1] tracking-[0.04em] text-white">
              {c.title.replace(/ Consultation$/, '')}
              <span className="block italic normal-case text-gold-shimmer">Consultation</span>
            </h3>
            <span
              className={cn('mt-3 block h-px w-12 origin-left bg-gradient-to-r from-accent to-transparent transition-all duration-700 group-hover:w-24', inView ? 'scale-x-100' : 'scale-x-0')}
              style={{ transitionDelay: inView ? `${400 + index * 180}ms` : '0ms' }}
            />
            <p className="mt-4 text-[14px] leading-relaxed text-white/60">{c.text}</p>
            <span className="mt-auto inline-flex items-center gap-3 pt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              <span className="border-b border-white/30 pb-0.5 transition-colors duration-300 group-hover:border-accent group-hover:text-champagne">{c.cta}</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-accent group-hover:bg-accent group-hover:text-noir">
                <Icon name="arrowRight" size={14} />
              </span>
            </span>
          </div>
        </article>
      </Link>
    </div>
  );
}

function Consultations() {
  return (
    <section className="pb-24">
      <div className="container max-w-6xl">
        <Reveal variant="fade" className="mb-8 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
          <span className="h-px w-10 bg-accent" />
          Two ways to meet us
          <span className="h-px w-10 bg-accent" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {CONSULTATIONS.map((c, i) => (
            <ConsultationCard key={c.title} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function OurStory() {
  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <Hero />
      <ValuesMarquee />
      <HowWeStarted />
      <TeamVideo />
      <WhatMakesUsDifferent />
      <FiveStarReviews />
      <PriceJourney />
      <Specialists />
      <SpecialistForm />
      <Consultations />
    </div>
  );
}
