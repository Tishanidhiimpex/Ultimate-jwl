import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import useInView from '../../components/motion/useInView';
import useScrollFx from '../../components/motion/useScrollFx';
import { JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from '../../data/journal';
import { cn } from '../../utils/helpers';

const readTime = (a) => `${a.minutes} min read`;

// Cursor spotlight + a gentle 3D tilt toward the cursor
const tiltMove = (e) => {
  trackSpot(e);
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--ry', `${x * 6}deg`);
  el.style.setProperty('--rx', `${-y * 6}deg`);
};
const tiltLeave = (e) => {
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
};

// ---------------------------------------------------------------------------
// Card used on the journal and under an article
// ---------------------------------------------------------------------------
// number: optional story number shown in gold outline (the journal list numbers its stories)
export function ArticleCard({ article, index = 0, number }) {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const delay = (index % 2) * 150;

  return (
    <div ref={ref} className={cn('h-full transition-all duration-1000 ease-out', inView ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0')} style={{ transitionDelay: `${delay}ms` }}>
      <Link
        to={`/journal/${article.slug}`}
        onMouseMove={tiltMove}
        onMouseLeave={tiltLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-noir-100 transition-[transform,border-color,box-shadow] duration-500 ease-out [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_rgba(184,151,90,0.45)]"
      >
        {/* Photo: opens upward like a curtain when the card scrolls in, the text never covers it */}
        <div
          className="relative aspect-[2/1] overflow-hidden bg-black transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(0.77,0,0.18,1)]"
          style={{ clipPath: inView ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)', transitionDelay: `${delay + 150}ms` }}
        >
          <img
            src={article.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-noir-100 to-transparent" />
          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: spotlight(0.16, 360) }} />
          <Sparkles />
          {/* Category chip */}
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne backdrop-blur-md">
            {article.category}
          </span>
          {/* Gold frame closes in on hover */}
          <span className="pointer-events-none absolute inset-4 rounded-xl border border-accent/0 transition-all duration-500 group-hover:inset-3 group-hover:border-accent/60" />
        </div>

        {/* Story */}
        <div
          className={cn('relative flex flex-1 flex-col px-6 pb-5 pt-3 transition-all duration-700 ease-out md:px-7', inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0')}
          style={{ transitionDelay: `${delay + 650}ms` }}
        >
          {number && (
          <span aria-hidden="true" className="text-outline-gold pointer-events-none absolute right-6 top-2 font-heading text-[48px] leading-none opacity-25 transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-60">
            {String(number).padStart(2, '0')}
          </span>
          )}
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">{readTime(article)}</p>
          <h3 className="mt-1.5 max-w-[82%] font-heading text-[clamp(20px,1.7vw,24px)] leading-[1.18] text-white transition-colors duration-300 group-hover:text-champagne">{article.title}</h3>
          {article.excerpt && <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-white/55">{article.excerpt}</p>}
          <span className="mt-auto flex items-center gap-3 pt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 transition-colors duration-300 group-hover:text-champagne">
            <span className="h-px w-8 bg-accent transition-all duration-500 group-hover:w-14" />
            Read story
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 -translate-x-2 fill-none stroke-current stroke-[1.8] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </Link>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
function Hero() {
  return (
    <section onMouseMove={trackSpot} className="relative overflow-hidden pb-10 pt-24 text-center lg:pt-28">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.1, 520) }} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[760px] -translate-x-1/2 animate-float rounded-full bg-accent/10 blur-[140px] motion-reduce:animate-none" />
      <div className="container relative">
        <Reveal variant="fade" className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
          <span className="h-px w-10 origin-right animate-line-grow bg-accent" />
          Notes from 47th Street
          <span className="h-px w-10 origin-left animate-line-grow bg-accent" />
        </Reveal>
        <SplitText as="h1" delay={150} className="mt-5 text-[clamp(48px,6.4vw,96px)] font-light leading-none" parts={[{ t: 'Journal', c: 'text-gold-shimmer' }]} />
        <Reveal as="p" variant="blur" delay={400} className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/70">
          Notes from the counter at 19 West 47th Street. Straight talk on diamonds, rings and watches from people who buy and sell them every
          day.
        </Reveal>
      </div>
    </section>
  );
}

// Category tabs: a gold pill slides behind the chosen one; each tab shows how many stories it holds
function Filters({ active, onChange, counts }) {
  const list = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const place = () => {
      const btn = list.current?.querySelector(`[data-cat="${active}"]`);
      if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <Reveal variant="up" delay={500} className="container">
      <div className="no-scrollbar mx-auto max-w-full overflow-x-auto">
        <div ref={list} className="relative mx-auto flex w-max items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur">
          {/* The sliding pill */}
          <span
            aria-hidden="true"
            className={cn('absolute inset-y-1.5 rounded-full bg-gradient-to-r from-accent to-champagne shadow-[0_8px_24px_-8px_rgba(184,151,90,0.8)] transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]', !pill.ready && 'opacity-0')}
            style={{ left: pill.left, width: pill.width }}
          />
          {JOURNAL_CATEGORIES.map((c) => (
            <button
              key={c}
              data-cat={c}
              onClick={() => onChange(c)}
              aria-pressed={active === c}
              className={cn(
                'relative flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 sm:px-5',
                active === c ? 'text-noir' : 'text-white/55 hover:text-champagne'
              )}
            >
              {c}
              <span className={cn('grid h-5 min-w-5 place-items-center rounded-full px-1 text-[9px] tracking-normal transition-colors duration-300', active === c ? 'bg-noir/15 text-noir' : 'bg-white/[0.06] text-white/45')}>
                {counts[c] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

// Lead story as a magazine spread: the photo opens like a curtain on the left, the story rises in
// on the right. The photo drifts with the scroll and tilts toward the cursor.
function Featured({ article, total }) {
  const img = useScrollFx((el, rect, vh) => {
    el.style.setProperty('--py', `${((rect.top + rect.height / 2 - vh / 2) * -0.06).toFixed(1)}px`);
  });

  return (
    <Link
      ref={img}
      to={`/journal/${article.slug}`}
      onMouseMove={trackSpot}
      className="group relative grid overflow-hidden rounded-[28px] border border-white/10 bg-noir-100 transition-colors duration-500 hover:border-accent/40 lg:grid-cols-[1.2fr_1fr]"
    >
      {/* Photo */}
      <div className="journal-curtain relative aspect-[4/3] overflow-hidden bg-black lg:aspect-auto lg:min-h-[520px]">
        <div className="absolute inset-[-6%] [transform:translate3d(0,var(--py,0px),0)]">
          <img src={article.image} alt="" className="h-full w-full animate-kenburns object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105 motion-reduce:animate-none" />
        </div>
        {/* Melts into the story panel */}
        <div className="absolute inset-0 bg-gradient-to-t from-noir-100 via-transparent to-transparent lg:bg-gradient-to-l" />
        <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.14, 480) }} />
        <Sparkles
          always
          spots={[
            { x: 46, y: 26, size: 22, delay: 0 },
            { x: 62, y: 38, size: 14, delay: 900 },
            { x: 52, y: 52, size: 18, delay: 1800 },
          ]}
        />
        {/* Featured chip */}
        <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Featured story
        </span>
        {/* Gold corner brackets close in on hover */}
        {['left-4 top-4 border-l border-t', 'right-4 top-4 border-r border-t', 'bottom-4 left-4 border-b border-l', 'bottom-4 right-4 border-b border-r'].map((pos) => (
          <span key={pos} className={cn('pointer-events-none absolute h-6 w-6 border-accent/0 transition-all duration-500 group-hover:h-10 group-hover:w-10 group-hover:border-accent/80', pos)} />
        ))}
      </div>

      {/* Story */}
      <div className="relative flex flex-col justify-center px-6 py-10 md:px-10 lg:py-14">
        <span aria-hidden="true" className="text-outline-gold pointer-events-none absolute right-6 top-4 font-heading text-[110px] leading-none opacity-30 transition-opacity duration-500 group-hover:opacity-60 md:right-10">
          01
        </span>
        <Reveal variant="fade" delay={350} className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]">
          <span className="rounded-full border border-accent/50 px-3 py-1 text-accent">{article.category}</span>
          <span className="text-white/50">{readTime(article)}</span>
        </Reveal>
        <SplitText as="h2" delay={450} className="relative mt-6 text-[clamp(30px,3.4vw,48px)] font-light leading-[1.08] text-white" parts={[article.title]} />
        <Reveal as="span" variant="fade" delay={700} className="mt-6 block h-px w-16 bg-gradient-to-r from-accent to-transparent transition-all duration-700 group-hover:w-28" />
        <Reveal as="p" variant="blur" delay={800} className="mt-6 max-w-md text-[16px] leading-relaxed text-white/70">
          {article.excerpt}
        </Reveal>
        <Reveal variant="up" delay={1000} className="mt-9 flex items-center justify-between gap-6">
          <span className="inline-flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-white transition-colors duration-300 group-hover:text-champagne">
            <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-accent/60">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <svg viewBox="0 0 24 24" className="relative h-4 w-4 fill-none stroke-current stroke-[1.6] transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-noir" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            Read the guide
          </span>
          {total > 1 && <span className="hidden text-[11px] uppercase tracking-[0.2em] text-white/35 sm:block">+{total - 1} more stories</span>}
        </Reveal>
      </div>
    </Link>
  );
}

export function AskInPerson() {
  return (
    <section onMouseMove={trackSpot} className="relative mt-24 overflow-hidden border-t border-white/10 py-24 text-center lg:py-32">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.1, 520) }} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[700px] -translate-x-1/2 -translate-y-1/2 animate-float rounded-full bg-accent/10 blur-[130px] motion-reduce:animate-none" />
      <div className="container relative">
        <SplitText as="h2" className="text-[clamp(36px,4.4vw,60px)] font-light leading-[1.05]" parts={['Rather ask ', { t: 'in person?', c: 'italic text-gold-shimmer' }]} />
        <Reveal as="p" variant="blur" delay={200} className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">
          Thirty minutes at the counter with a specialist. Free, no pressure, and you will leave knowing more than you did.
        </Reveal>
        <Reveal variant="up" delay={400}>
          <LuxeButton to="/book-an-appointment" className="mt-10">
            Book an Appointment
          </LuxeButton>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Journal() {
  const [category, setCategory] = useState('All');
  const list = category === 'All' ? JOURNAL_ARTICLES : JOURNAL_ARTICLES.filter((a) => a.category === category);
  const [lead, ...rest] = list;
  const counts = Object.fromEntries(JOURNAL_CATEGORIES.map((c) => [c, c === 'All' ? JOURNAL_ARTICLES.length : JOURNAL_ARTICLES.filter((a) => a.category === c).length]));

  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <Hero />
      <Filters active={category} onChange={setCategory} counts={counts} />

      {/* key: switching the filter replays the entrance animations */}
      <section key={category} className="container mt-12 lg:mt-16">
        <div className="mx-auto max-w-5xl">
          {lead ? (
            <>
              <div className="animate-rise">
                <Featured article={lead} total={list.length} />
              </div>
              {rest.length > 0 && (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {rest.map((a, i) => (
                    <ArticleCard key={a.slug} article={a} index={i} number={i + 2} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="animate-rise py-20 text-center font-heading text-[26px] italic text-white/60">
              New {category.toLowerCase()} stories are on the way.
            </p>
          )}
        </div>
      </section>

      <AskInPerson />
    </div>
  );
}
