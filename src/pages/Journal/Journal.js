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
export function ArticleCard({ article, index = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={cn('transition-all duration-1000 ease-out', inView ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-12 opacity-0 blur-[6px]')}
      style={{ transitionDelay: `${(index % 2) * 150}ms` }}
    >
      <Link
        to={`/journal/${article.slug}`}
        onMouseMove={tiltMove}
        onMouseLeave={tiltLeave}
        className="group relative block aspect-[4/3] overflow-hidden bg-black transition-transform duration-300 ease-out [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
      >
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${article.tint} 0%, ${article.tint}cc 22%, transparent 60%)` }} />
        <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: spotlight(0.16, 360) }} />
        <Sparkles />
        {/* Gold frame closes in on hover */}
        <span className="pointer-events-none absolute inset-4 border border-accent/0 transition-all duration-500 group-hover:inset-3 group-hover:border-accent/60" />

        <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
            <span className="text-accent">{article.category}</span> · {readTime(article)}
          </p>
          <h3 className="mt-2 max-w-md font-heading text-[clamp(20px,2vw,26px)] leading-[1.15] text-white">{article.title}</h3>
          <span className="mt-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
            Read <span className="h-px w-6 bg-champagne transition-all duration-500 group-hover:w-10" />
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

// Category tabs: a gold underline slides to the chosen one
function Filters({ active, onChange }) {
  const list = useRef(null);
  const [bar, setBar] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const btn = list.current?.querySelector(`[data-cat="${active}"]`);
    if (btn) setBar({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [active]);

  return (
    <Reveal variant="up" delay={500} className="container">
      <div className="mx-auto max-w-5xl border-t border-white/10 pt-8">
        <div ref={list} className="relative mx-auto flex w-max max-w-full flex-wrap justify-center gap-x-7 gap-y-3 pb-3">
          {JOURNAL_CATEGORIES.map((c) => (
            <button
              key={c}
              data-cat={c}
              onClick={() => onChange(c)}
              aria-pressed={active === c}
              className={cn('text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300', active === c ? 'text-white' : 'text-white/50 hover:text-champagne')}
            >
              {c}
            </button>
          ))}
          <span
            className="absolute bottom-0 h-px bg-accent shadow-[0_0_10px_rgba(230,207,156,0.9)] transition-all duration-500 ease-out"
            style={{ left: bar.left, width: bar.width }}
          />
        </div>
      </div>
    </Reveal>
  );
}

// Big lead story: slow zoom on the photo, parallax as you scroll, title rises in
function Featured({ article }) {
  const img = useScrollFx((el, rect, vh) => {
    el.style.setProperty('--py', `${((rect.top + rect.height / 2 - vh / 2) * -0.08).toFixed(1)}px`);
  });

  return (
    <Link
      ref={img}
      to={`/journal/${article.slug}`}
      onMouseMove={trackSpot}
      className="group relative block aspect-[4/5] overflow-hidden bg-black sm:aspect-[16/10]"
    >
      <div className="absolute inset-[-6%] [transform:translate3d(0,var(--py,0px),0)]">
        <img src={article.image} alt="" className="h-full w-full animate-kenburns object-cover motion-reduce:animate-none" />
      </div>
      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${article.tint} 5%, ${article.tint}b3 35%, transparent 75%)` }} />
      <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.14, 520) }} />
      <Sparkles
        always
        spots={[
          { x: 46, y: 22, size: 22, delay: 0 },
          { x: 60, y: 34, size: 14, delay: 900 },
          { x: 52, y: 46, size: 18, delay: 1800 },
        ]}
      />

      <div className="absolute inset-x-6 bottom-8 md:inset-x-12 md:bottom-12">
        <Reveal variant="fade" delay={200} className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/75">
          <span className="text-accent">{article.category}</span> · {article.minutes} min read
        </Reveal>
        <SplitText as="h2" delay={300} className="mt-4 max-w-2xl text-[clamp(32px,4.4vw,60px)] font-light leading-[1.05] text-white" parts={[article.title]} />
        <Reveal as="p" variant="blur" delay={600} className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/80">
          {article.excerpt}
        </Reveal>
        <Reveal variant="up" delay={800}>
          <span className="mt-7 inline-flex items-center gap-3 border-b border-white/80 pb-1.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-white transition-colors duration-300 group-hover:border-accent group-hover:text-champagne">
            Read the guide
            <span className="h-px w-0 bg-champagne transition-all duration-500 group-hover:w-8" />
          </span>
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

  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <Hero />
      <Filters active={category} onChange={setCategory} />

      {/* key: switching the filter replays the entrance animations */}
      <section key={category} className="container mt-12 lg:mt-16">
        <div className="mx-auto max-w-5xl">
          {lead ? (
            <>
              <div className="animate-rise">
                <Featured article={lead} />
              </div>
              {rest.length > 0 && (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {rest.map((a, i) => (
                    <ArticleCard key={a.slug} article={a} index={i} />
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
