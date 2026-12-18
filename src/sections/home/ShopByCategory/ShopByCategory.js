import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import Sparkles from '../../../components/motion/Sparkles';
import SplitText from '../../../components/motion/SplitText';
import useScrollFx from '../../../components/motion/useScrollFx';
import { CATEGORIES } from '../../../data/categories';
import { cn } from '../../../utils/helpers';

const SLIDE_DURATION = 3000; // ms each category stays on the large card

const SHORT = {
  'wedding-bands': 'Classic and diamond bands',
  earrings: 'Studs, hoops and drops',
  necklaces: 'Pendants and tennis chains',
  bracelets: 'Tennis bracelets and bangles',
};

const pad = (n) => String(n + 1).padStart(2, '0');

export default function ShopByCategory() {
  const gridRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false); // after reveal, drop delays so hover reacts instantly
  const [active, setActive] = useState(0); // category shown on the large card
  const [paused, setPaused] = useState(false);

  // Start the card reveals when the grid scrolls into view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => setSettled(true), 2400);
    return () => clearTimeout(timer);
  }, [visible]);

  // Big outlined word drifts sideways while the section scrolls past
  const wordRef = useScrollFx((el, rect, vh) => {
    const p = (vh - rect.top) / (vh + rect.height);
    el.style.transform = `translate3d(${(0.4 - p) * 40}%, 0, 0)`;
  });

  // Auto-rotate the large card: the next slide starts when the active progress bar finishes
  // filling, so pausing on hover keeps bar and slide in sync.
  const next = () => setActive((a) => (a + 1) % CATEGORIES.length);

  const wait = (ms) => (visible && !settled ? `${ms}ms` : '0ms');
  const curtain = (ms) => ({ className: cn('curtain', visible && 'is-in'), style: { '--delay': wait(ms) } });
  const imageSettle = (ms) => ({
    style: { transitionDelay: wait(ms) },
    className: cn('absolute inset-0 transition-transform duration-[1800ms] ease-out', visible ? 'scale-100' : 'scale-125'),
  });
  const current = CATEGORIES[active];

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <span
        ref={wordRef}
        aria-hidden="true"
        className="text-outline pointer-events-none absolute left-0 top-6 select-none whitespace-nowrap font-heading text-[26vw] italic leading-none will-change-transform lg:text-[17vw]"
      >
        Discover
      </span>

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Heading: title left, link right */}
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal variant="fade" className="flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <Icon name="diamond" size={14} className="text-accent" />
              <span className="text-[11px] font-medium uppercase tracking-wide4 text-accent">Discover</span>
            </Reveal>
            <SplitText
              as="h2"
              className="mt-5 text-[clamp(40px,5vw,68px)] font-light leading-[1.02]"
              parts={['Shop By ', { t: 'Category', c: 'italic text-gold-shimmer' }]}
            />
            <Reveal
              as="p"
              variant="blur"
              delay={250}
              className="mt-6 max-w-md border-l border-accent/50 pl-5 text-[15px] leading-relaxed text-white/60"
            >
              From timeless solitaires to everyday sparkle, find the piece that tells your story.
            </Reveal>
          </div>
          <Reveal variant="up" delay={350}>
            <Link to="/shop" className="group/all inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-white">
              <span className="border-b border-white/25 pb-1 transition-colors group-hover/all:border-accent group-hover/all:text-champagne">
                View All Jewelry
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover/all:border-accent group-hover/all:bg-accent group-hover/all:text-noir">
                <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover/all:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Bento grid: rotating feature + four tiles */}
        <div ref={gridRef} className="grid grid-cols-2 gap-3 lg:h-[480px] lg:grid-cols-4 lg:grid-rows-2 lg:gap-4">
          {/* ---------- Large rotating card ---------- */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={curtain(100).style}
            className={cn(
              curtain(100).className,
              'group relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl bg-black lg:row-span-2 lg:aspect-auto'
            )}
          >
            <Link to={`/shop/${current.slug}`} className="absolute inset-0" aria-label={`Shop ${current.name}`}>
              {/* All photos stacked; the active one crossfades in */}
              <div {...imageSettle(100)}>
                {CATEGORIES.map((cat, i) => (
                  <div
                    key={cat.slug}
                    className={cn(
                      'absolute inset-0 transition-all duration-[1200ms] ease-out',
                      i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                    )}
                  >
                    <div className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-110">
                      <img
                        src={cat.image}
                        alt={i === active ? cat.name : ''}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        className={cn('h-full w-full object-cover', i === active && 'animate-kenburns')}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Light streak + gold frame on hover */}
              <span className="pointer-events-none absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-1000 ease-out group-hover:left-[130%]" />
              <Sparkles spots={[{ x: 42, y: 22, size: 22, delay: 0 }, { x: 58, y: 32, size: 14, delay: 600 }, { x: 47, y: 40, size: 17, delay: 1100 }]} />
              <span className="pointer-events-none absolute inset-3 rounded-xl border border-accent/70 opacity-0 transition-all duration-500 group-hover:inset-4 group-hover:opacity-100" />

              <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium tracking-[0.15em] text-white backdrop-blur-md">
                {pad(active)} <span className="text-white/50">/ {pad(CATEGORIES.length - 1)}</span>
              </span>

              <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-noir shadow-lg transition-all duration-500 group-hover:rotate-[-45deg] group-hover:scale-110 group-hover:bg-accent">
                <Icon name="arrowRight" size={18} />
              </span>

              {/* Text: re-animates each time the slide changes */}
              <div
                style={{ transitionDelay: wait(900) }}
                className={cn(
                  'absolute inset-x-0 bottom-0 p-5 pb-10 text-white transition-all duration-700 ease-out lg:p-7 lg:pb-11',
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                )}
              >
                <div key={active} className="animate-fade-up-slow">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/60 bg-black/30 px-3 py-1 text-[10px] font-medium uppercase tracking-wide3 text-accent backdrop-blur">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    {active === 0 ? 'Most Loved' : 'Featured'}
                  </span>
                  <h3 className="font-heading text-[clamp(26px,2.5vw,36px)] font-light leading-tight text-white">{current.name}</h3>
                  <span className="mt-2 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-20" />
                  <p className="mt-2 max-w-sm text-[14px] text-white/70">{current.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors duration-300 group-hover:bg-accent">
                    Explore Collection{' '}
                    <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Progress bars (clickable) */}
            <div className="absolute inset-x-5 bottom-4 flex gap-2 lg:inset-x-7">
              {CATEGORIES.map((cat, i) => (
                <button
                  key={cat.slug}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${cat.name}`}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/20"
                >
                  <span
                    key={i === active ? `on-${active}` : 'off'}
                    onAnimationEnd={i === active ? next : undefined}
                    style={{ animationDuration: `${SLIDE_DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                    className={cn(
                      'block h-full rounded-full bg-accent',
                      i < active && 'w-full',
                      i === active && (visible ? 'animate-progress' : 'w-0'),
                      i > active && 'w-0'
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ---------- Four small tiles ---------- */}
          {CATEGORIES.slice(1).map((cat, i) => {
            const index = i + 1;
            const isActive = index === active;
            const cardDelay = 300 + i * 160;
            const reveal = curtain(cardDelay);

            return (
              <Link
                key={cat.slug}
                to={`/shop/${cat.slug}`}
                style={reveal.style}
                className={cn(reveal.className, 'group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-black lg:aspect-auto')}
              >
                <div {...imageSettle(cardDelay)}>
                  <div className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-110">
                    <img src={cat.image} alt={cat.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-colors duration-500 group-hover:from-black" />

                <span className="pointer-events-none absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-1000 ease-out group-hover:left-[130%]" />
                <Sparkles />
                <span className="pointer-events-none absolute inset-3 rounded-xl border border-accent/70 opacity-0 transition-all duration-500 group-hover:inset-4 group-hover:opacity-100" />
                {/* Gold outline marks the category currently shown on the large card */}
                <span
                  className={cn(
                    'pointer-events-none absolute inset-0 rounded-2xl border-2 transition-colors duration-500',
                    isActive ? 'border-accent' : 'border-transparent'
                  )}
                />

                <span
                  className={cn(
                    'absolute left-5 top-5 rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.15em] backdrop-blur-md transition-colors duration-500',
                    isActive ? 'bg-accent text-noir' : 'border border-white/15 bg-black/40 text-white'
                  )}
                >
                  {pad(index)}
                </span>

                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-noir shadow-lg transition-all duration-500 group-hover:rotate-[-45deg] group-hover:scale-110 group-hover:bg-accent">
                  <Icon name="arrowRight" size={16} />
                </span>

                <div
                  style={{ transitionDelay: wait(cardDelay + 700) }}
                  className={cn(
                    'absolute inset-x-0 bottom-0 p-4 text-white transition-all duration-700 ease-out',
                    visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  )}
                >
                  <h3 className="font-heading text-[19px] font-normal leading-tight text-white transition-transform duration-500 group-hover:-translate-y-1 lg:text-[22px]">
                    {cat.name}
                  </h3>
                  <span className="mt-2 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-20" />
                  <p className="mt-1 max-h-0 overflow-hidden text-[13px] text-white/70 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-10 group-hover:opacity-100">
                    {SHORT[cat.slug]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
