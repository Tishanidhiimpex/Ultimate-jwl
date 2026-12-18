import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import { CATEGORIES } from '../../../data/categories';
import { cn } from '../../../utils/helpers';

const SLIDE_DURATION = 3000; // ms each category stays on the large card

const DESCRIPTIONS = {
  'engagement-rings': 'Solitaires, halos and three-stone designs set with certified diamonds, made for the moment you ask.',
  'wedding-bands': 'Classic, eternity and diamond bands crafted to be worn every day, for a lifetime.',
  earrings: 'Diamond studs, hoops and drops that add a quiet sparkle to every look.',
  necklaces: 'Solitaire pendants and tennis necklaces designed to sit beautifully close to the heart.',
  bracelets: 'Tennis bracelets and pavé bangles that catch the light with every movement.',
};

const SHORT = {
  'wedding-bands': 'Classic and diamond bands',
  earrings: 'Studs, hoops and drops',
  necklaces: 'Pendants and tennis chains',
  bracelets: 'Tennis bracelets and bangles',
};

const pad = (n) => String(n + 1).padStart(2, '0');

// Fade-up helper for the heading parts
const reveal = (visible) =>
  cn('transition-all duration-700 ease-out', visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0');

export default function ShopByCategory() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false); // after reveal, drop delays so hover reacts instantly
  const [active, setActive] = useState(0); // category shown on the large card
  const [paused, setPaused] = useState(false);

  // Start reveal animations when the section scrolls into view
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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(() => setSettled(true), 2000);
    return () => clearTimeout(timer);
  }, [visible]);

  // Auto-rotate the large card (01 → 02 → … → 05 → 01): the next slide starts when the
  // active progress bar finishes filling, so pausing on hover keeps bar and slide in sync.
  const next = () => setActive((a) => (a + 1) % CATEGORIES.length);

  const delay = (ms) => ({ transitionDelay: visible && !settled ? `${ms}ms` : '0ms' });
  const current = CATEGORIES[active];

  const cardBase = 'group relative block overflow-hidden rounded-2xl bg-soft transition-opacity duration-1000 ease-out';
  const imageReveal = (ms) => ({
    style: delay(ms),
    className: cn('absolute inset-0 transition-transform duration-[1600ms] ease-out', visible ? 'scale-100' : 'scale-110'),
  });

  return (
    <section ref={sectionRef} className="overflow-hidden py-14 lg:py-16">
      <div className="container">
        {/* Editorial heading: title left, link right */}
        <div className="relative mb-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="relative">
            <span className={cn('flex items-center gap-3', reveal(visible))}>
              <span className="h-px w-10 bg-accent" />
              <Icon name="diamond" size={14} className="text-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-wide4 text-accent-dark">Discover</span>
            </span>

            <h2
              className={cn('mt-4 text-[clamp(36px,4.5vw,56px)] font-medium leading-[1.05]', reveal(visible))}
              style={delay(100)}
            >
              Shop By{' '}
              <span className="relative inline-block italic text-accent-dark">
                Category
                {/* Hand-drawn gold underline */}
                <svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-3 w-full text-accent"
                >
                  <path
                    d="M2 9 C 50 2, 120 2, 198 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset={visible ? 0 : 1}
                    style={{ transition: 'stroke-dashoffset 1.2s ease-out 0.6s' }}
                  />
                </svg>
              </span>
            </h2>

            <p
              className={cn('mt-5 max-w-md border-l-2 border-accent/50 pl-4 text-[15px] leading-relaxed text-ink/65', reveal(visible))}
              style={delay(200)}
            >
              From timeless solitaires to everyday sparkle, find the piece that tells your story.
            </p>
          </div>
          <Link
            to="/shop"
            style={delay(300)}
            className={cn(
              'group/all inline-flex items-center gap-3 self-start text-[12px] font-medium uppercase tracking-[0.2em] text-primary md:self-auto',
              reveal(visible)
            )}
          >
            <span className="border-b border-primary/30 pb-1 transition-colors group-hover/all:border-accent group-hover/all:text-accent-dark">
              View All Jewelry
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-primary/20 transition-all duration-300 group-hover/all:border-accent group-hover/all:bg-accent group-hover/all:text-white">
              <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover/all:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* Bento grid: rotating feature + four tiles */}
        <div className="grid grid-cols-2 gap-4 lg:h-[500px] lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          {/* ---------- Large rotating card ---------- */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={delay(300)}
            className={cn(
              cardBase,
              'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto',
              visible ? 'opacity-100' : 'opacity-0'
            )}
          >
            <Link to={`/shop/${current.slug}`} className="absolute inset-0" aria-label={`Shop ${current.name}`}>
              {/* All photos stacked; the active one crossfades in */}
              <div {...imageReveal(300)}>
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Light streak + gold frame on hover */}
              <span className="pointer-events-none absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 ease-out group-hover:left-[130%]" />
              <span className="pointer-events-none absolute inset-3 rounded-xl border border-accent/70 opacity-0 transition-all duration-500 group-hover:inset-4 group-hover:opacity-100" />

              {/* Number badge (changes with slide) */}
              <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium tracking-[0.15em] text-white backdrop-blur-md">
                {pad(active)} <span className="text-white/50">/ {pad(CATEGORIES.length - 1)}</span>
              </span>

              <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-primary shadow-lg transition-all duration-500 group-hover:rotate-[-45deg] group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                <Icon name="arrowRight" size={18} />
              </span>

              {/* Text: re-animates each time the slide changes */}
              <div
                style={delay(800)}
                className={cn(
                  'absolute inset-x-0 bottom-0 p-6 pb-12 text-white transition-all duration-700 ease-out lg:p-8 lg:pb-14',
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                )}
              >
                <div key={active} className="animate-fade-up-slow">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/70 px-3 py-1 text-[10px] font-medium uppercase tracking-wide3 text-accent">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    {active === 0 ? 'Most Loved' : 'Featured'}
                  </span>
                  <h3 className="font-heading text-[clamp(28px,3vw,40px)] font-medium leading-tight text-white">
                    {current.name}
                  </h3>
                  <span className="mt-2 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-20" />
                  <p className="mt-3 max-w-sm text-[15px] text-white/80">{DESCRIPTIONS[current.slug]}</p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    Explore Collection{' '}
                    <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Progress bars (clickable) */}
            <div className="absolute inset-x-6 bottom-5 flex gap-2 lg:inset-x-8">
              {CATEGORIES.map((cat, i) => (
                <button
                  key={cat.slug}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${cat.name}`}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"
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
            const cardDelay = 450 + i * 150;

            return (
              <Link
                key={cat.slug}
                to={`/shop/${cat.slug}`}
                style={delay(cardDelay)}
                className={cn(
                  cardBase,
                  'aspect-square lg:aspect-auto',
                  'ring-2 ring-offset-2 transition-[opacity,box-shadow] duration-500',
                  isActive ? 'ring-accent' : 'ring-transparent',
                  visible ? 'opacity-100' : 'opacity-0'
                )}
              >
                <div {...imageReveal(cardDelay)}>
                  <div className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-110">
                    <img src={cat.image} alt={cat.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-colors duration-500 group-hover:from-black/85" />

                <span className="pointer-events-none absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-all duration-1000 ease-out group-hover:left-[130%]" />
                <span className="pointer-events-none absolute inset-3 rounded-xl border border-accent/70 opacity-0 transition-all duration-500 group-hover:inset-4 group-hover:opacity-100" />

                <span
                  className={cn(
                    'absolute left-5 top-5 rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.15em] backdrop-blur-md transition-colors duration-500',
                    isActive ? 'bg-accent text-white' : 'bg-white/15 text-white'
                  )}
                >
                  {pad(index)}
                </span>

                <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-primary shadow-lg transition-all duration-500 group-hover:rotate-[-45deg] group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                  <Icon name="arrowRight" size={18} />
                </span>

                <div
                  style={delay(cardDelay + 500)}
                  className={cn(
                    'absolute inset-x-0 bottom-0 p-5 text-white transition-all duration-700 ease-out',
                    visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  )}
                >
                  <h3 className="font-heading text-[22px] font-medium leading-tight text-white transition-transform duration-500 group-hover:-translate-y-1 lg:text-[26px]">
                    {cat.name}
                  </h3>
                  <span className="mt-2 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-20" />
                  <p className="mt-1 max-h-0 overflow-hidden text-[13px] text-white/75 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-10 group-hover:opacity-100">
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
