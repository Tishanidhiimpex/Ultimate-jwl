import { useEffect, useState } from 'react';
import Icon from '../../components/common/Icon/Icon';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import useInView from '../../components/motion/useInView';
import { COUPLES, TestimonialsHero } from '../Testimonials/Testimonials';
import { cn } from '../../utils/helpers';

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
const REVIEWS = [
  {
    name: 'Arsen Murdakhayev',
    text: "I was in the look for a watch for my wife and came across Avi he gave me the best quality and price. Couldn't have asked for a better experience. His knowledge and customer service is second to none",
  },
  ...COUPLES.map(({ name, text }) => ({ name, text })),
];

const CLOCKS = [
  { city: 'New York', tz: 'America/New_York', home: true },
  { city: 'London', tz: 'Europe/London' },
  { city: 'Dubai', tz: 'Asia/Dubai' },
  { city: 'Mumbai', tz: 'Asia/Kolkata' },
  { city: 'Tokyo', tz: 'Asia/Tokyo' },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
function PriceBeatIntro() {
  const [ref, inView] = useInView({ threshold: 0.4 });

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-accent/10 blur-[150px]" />
      <div className="container relative grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            Our Guarantee
          </Reveal>
          <SplitText as="h1" delay={150} className="mt-5 text-[clamp(46px,6.4vw,92px)] font-light leading-[0.98]" parts={['Price Beat ', { t: 'Program', c: 'italic text-gold-shimmer' }]} />

          {/* "Price Match?" gets struck through, then "No, We Price Beat." rises in */}
          <div ref={ref} className="mt-10 font-heading text-[clamp(28px,3.4vw,46px)] font-light leading-tight">
            <span className="relative inline-block text-white/55">
              Price Match?
              <span
                className={cn('absolute left-[-4%] top-1/2 h-[2px] w-[108%] origin-left -rotate-3 bg-accent transition-transform duration-700 ease-out', inView ? 'scale-x-100' : 'scale-x-0')}
                style={{ transitionDelay: '500ms' }}
              />
            </span>
            <span className="block overflow-hidden">
              <span
                className={cn('block transition-all duration-1000 ease-out', inView ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0')}
                style={{ transitionDelay: '1100ms' }}
              >
                No, <span className="italic text-champagne">We Price Beat.</span>
              </span>
            </span>
          </div>
        </div>

        <Reveal variant="blur" delay={300} className="space-y-6 self-end text-[16px] leading-relaxed text-white/70">
          <p>
            Yes, we supply those GIA-certified diamonds to all of the luxury brands and online platforms you're thinking of. With our
            position in the supply chain, we know we have the lowest prices, guaranteed.
          </p>
          <p>
            While other diamond retailers offer price matching, <span className="text-white">we guarantee we can price beat</span> any
            competitor for a diamond with the same GIA-certified quality and specs.* We encourage you to shop around and then bring your
            favorite diamond and engagement ring design to us to see for yourself:{' '}
            <span className="text-champagne">our prices truly can't be beat.</span>
          </p>
          <p className="border-l border-accent/50 pl-5 text-[13px] italic leading-relaxed text-white/45">
            *Ultimate Diamond reserves the right to review and decide in our discretion whether the diamond is comparable in quality and
            specs. These specs include carat weight, cut, color, clarity, fluorescence, table and depth percentage, symmetry, etc.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function WorldClock({ city, tz, home, now }) {
  const time = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(now);
  const [hh, mm] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' })
    .format(now)
    .split(':')
    .map(Number);
  const secs = now.getSeconds();
  const hourDeg = ((hh % 12) + mm / 60) * 30;
  const minDeg = (mm + secs / 60) * 6;

  return (
    <li className="flex flex-col items-center text-center">
      <span className={cn('relative block h-20 w-20 rounded-full border bg-black', home ? 'border-accent shadow-[0_0_30px_-6px_rgba(230,207,156,0.7)]' : 'border-white/20')}>
        {[0, 90, 180, 270].map((d) => (
          <span key={d} className="absolute left-1/2 top-1 h-1.5 w-px origin-[50%_36px] bg-white/40" style={{ transform: `translateX(-50%) rotate(${d}deg)` }} />
        ))}
        <span className="absolute bottom-1/2 left-1/2 h-5 w-[2px] origin-bottom rounded-full bg-white transition-transform duration-500" style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }} />
        <span className="absolute bottom-1/2 left-1/2 h-7 w-px origin-bottom rounded-full bg-champagne transition-transform duration-500" style={{ transform: `translateX(-50%) rotate(${minDeg}deg)` }} />
        <span className="absolute bottom-1/2 left-1/2 h-8 w-px origin-bottom bg-accent/60" style={{ transform: `translateX(-50%) rotate(${secs * 6}deg)` }} />
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </span>
      <span className={cn('mt-3 text-[11px] uppercase tracking-[0.2em]', home ? 'text-champagne' : 'text-white/60')}>{city}</span>
      <span className="mt-0.5 font-heading text-[18px] text-white">{time}</span>
    </li>
  );
}

function VirtualConsultation() {
  const now = useNow(1000);
  return (
    <section className="py-12 lg:py-16">
      <div className="container">
        <Reveal variant="scale" duration={1200}>
          <div className="glow-border rounded-3xl bg-white/10">
            <div className="relative grid items-center gap-10 overflow-hidden rounded-[calc(1.5rem-1px)] bg-noir-50 px-7 py-12 md:px-12 lg:grid-cols-[1fr_1.2fr]">
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" />
              <div className="relative">
                <SplitText as="h2" className="text-[clamp(34px,4vw,54px)] font-light leading-[1.05]" parts={['Virtual ', { t: 'Consultation', c: 'italic text-gold-shimmer' }]} />
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/70">
                  Even if you're in a different time zone, our diamond specialists are ready to meet with you virtually.
                </p>
                <LuxeButton to="/book-an-appointment" className="mt-8">
                  Book Appointment
                </LuxeButton>
              </div>
              <ul className="relative grid grid-cols-3 gap-y-8 sm:grid-cols-5">
                {CLOCKS.map((c) => (
                  <WorldClock key={c.city} {...c} now={now} />
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SLIDE_MS = 6000;

function ReviewSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.3 });
  const go = (d) => setIndex((i) => (i + d + REVIEWS.length) % REVIEWS.length);
  const r = REVIEWS[index];

  return (
    <section ref={ref} className="relative overflow-hidden py-20 lg:py-28">
      <div className="container relative">
        <div className="relative mx-auto max-w-3xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <span className="absolute -top-7 left-1/2 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-2xl border border-accent/40 bg-noir font-heading text-[40px] leading-none text-accent">
            ”
          </span>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-noir-100 to-noir-50 px-6 pb-10 pt-14 text-center md:px-14">
            <div key={index} className="animate-fade-up-slow">
              <div className="flex justify-center gap-2 text-accent">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} className="animate-rise" style={{ animationDelay: `${s * 90}ms` }}>
                    <Icon name="star" size={30} filled />
                  </span>
                ))}
              </div>
              <blockquote className="mt-7 font-heading text-[clamp(20px,2.2vw,27px)] font-light italic leading-snug text-white/90">“{r.text}”</blockquote>
              <div className="mt-8 flex flex-col items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-accent/50 bg-black font-heading text-[22px] text-accent">{r.name[0]}</span>
                <span className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white">{r.name}</span>
              </div>
            </div>

            {/* dots + timer line */}
            <div className="mt-8 flex justify-center gap-2">
              {REVIEWS.map((rv, i) => (
                <button
                  key={rv.name}
                  onClick={() => setIndex(i)}
                  aria-label={`Review ${i + 1}`}
                  className={cn('h-2 rounded-full transition-all duration-500', i === index ? 'w-8 bg-accent' : 'w-2 bg-white/25 hover:bg-white/50')}
                />
              ))}
            </div>
            <span className="absolute inset-x-0 bottom-0 h-px bg-white/10">
              <span
                key={`p-${index}`}
                onAnimationEnd={() => go(1)}
                className={cn('block h-full bg-gradient-to-r from-accent to-champagne', inView ? 'animate-progress' : 'w-0')}
                style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
              />
            </span>
          </div>

          {[-1, 1].map((d) => (
            <button
              key={d}
              onClick={() => go(d)}
              aria-label={d < 0 ? 'Previous review' : 'Next review'}
              className={cn(
                'absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-noir/80 text-white backdrop-blur transition-all duration-300 hover:border-accent hover:bg-accent hover:text-noir',
                d < 0 ? '-left-4 md:-left-20' : '-right-4 md:-right-20'
              )}
            >
              <Icon name={d < 0 ? 'chevronLeft' : 'chevronRight'} size={20} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function PriceBeat() {
  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <PriceBeatIntro />
      <VirtualConsultation />
      <div className="mt-16 border-t border-white/10 bg-gradient-to-b from-noir-50 to-noir">
        <TestimonialsHero />
      </div>
      <ReviewSlider />
    </div>
  );
}
