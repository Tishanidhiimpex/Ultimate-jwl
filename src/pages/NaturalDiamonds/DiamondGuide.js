import { Link } from 'react-router-dom';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import useInView from '../../components/motion/useInView';
import useScrollFx from '../../components/motion/useScrollFx';
import { SITE } from '../../constants/site';
import { cn } from '../../utils/helpers';

// Shared layout for the diamond guide pages (Natural Diamonds, Lab-Grown Diamonds)

// Highlighted text inside an answer: an internal link (`to`), an external link (`href`) or plain gold text
export function Mark({ to, href, children }) {
  const cls = 'text-champagne underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent';
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>;
  return <span className="text-champagne">{children}</span>;
}

const SPOTLIGHT = spotlight();

// ---------------------------------------------------------------------------
// Line-drawn brilliant-cut diamond: strokes draw in one by one, then the stone slowly turns
// ---------------------------------------------------------------------------
const DIAMOND_LINES = [
  'M20 42 L40 20 H80 L100 42 L60 104 Z', // outline
  'M20 42 H100', // girdle
  'M40 20 L50 42 L60 20 L70 42 L80 20', // crown facets
  'M30 31 L50 42 M90 31 L70 42',
  'M50 42 L60 104 L70 42',
  'M20 42 L60 104 L100 42',
  'M35 42 L60 104 M85 42 L60 104',
];

function DiamondArt() {
  // Scroll parallax: drifts up and tilts as the hero scrolls away
  const ref = useScrollFx((el, rect) => {
    el.style.transform = `translate3d(0, ${rect.top * 0.18}px, 0) rotate(${rect.top * 0.03}deg)`;
  });

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[380px] will-change-transform">
      <span className="absolute inset-[12%] animate-float rounded-full bg-accent/15 blur-[70px] motion-reduce:animate-none" />
      <span className="absolute inset-[6%] animate-spin-slow rounded-full border border-dashed border-accent/20 motion-reduce:animate-none" />
      <span className="absolute inset-[18%] rounded-full border border-white/5" />
      <div className="group absolute inset-[16%]">
        <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_0_24px_rgba(230,207,156,0.35)]" fill="none">
          <defs>
            <linearGradient id="dg-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffaf0" />
              <stop offset="55%" stopColor="#e6cf9c" />
              <stop offset="100%" stopColor="#b8955a" />
            </linearGradient>
          </defs>
          {DIAMOND_LINES.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength="1"
              strokeDasharray="1"
              stroke="url(#dg-stroke)"
              strokeWidth={i === 0 ? 1.4 : 0.7}
              strokeLinejoin="round"
              className="animate-draw [stroke-dashoffset:1] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
              style={{ animationDelay: `${300 + i * 180}ms`, animationDuration: '1.8s' }}
            />
          ))}
        </svg>
        <Sparkles
          always
          spots={[
            { x: 30, y: 30, size: 20, delay: 0 },
            { x: 74, y: 38, size: 14, delay: 700 },
            { x: 52, y: 72, size: 16, delay: 1400 },
          ]}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
function Hero({ title, accent, intro }) {
  return (
    <section onMouseMove={trackSpot} className="relative overflow-hidden pb-16 pt-24 lg:pb-24 lg:pt-32" style={{ backgroundImage: SPOTLIGHT }}>
      <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] animate-float rounded-full bg-accent/10 blur-[150px] motion-reduce:animate-none" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[320px] w-[320px] animate-float rounded-full bg-champagne/5 blur-[120px] [animation-delay:-6s] motion-reduce:animate-none" />

      <div className="container relative grid max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 origin-left animate-line-grow bg-accent" />
            Diamonds
          </Reveal>
          <SplitText
            as="h1"
            delay={150}
            className="mt-5 text-[clamp(40px,5.2vw,76px)] font-light leading-[1.02]"
            parts={[title, { t: accent, c: 'italic text-gold-shimmer' }]}
          />
          <Reveal variant="blur" delay={400}>
            <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-white/70">{intro}</p>
          </Reveal>
          <Reveal variant="up" delay={650}>
            <LuxeButton to="/book-an-appointment" className="mt-9">
              Book an Appointment
            </LuxeButton>
          </Reveal>
        </div>
        <Reveal variant="scale" delay={200} duration={1400} className="hidden lg:block">
          <DiamondArt />
        </Reveal>
      </div>
    </section>
  );
}

// One Q&A row: number counts in, a gold rule grows under the question, text rises with a blur
function QuestionRow({ index, q, a }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const shown = inView ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-8 opacity-0 blur-[6px]';

  return (
    <div
      ref={ref}
      className="group relative grid gap-4 rounded-2xl px-0 py-9 transition-colors duration-500 hover:bg-white/[0.025] md:grid-cols-[300px_1fr] md:gap-12 md:px-6"
    >
      <div className={cn('transition-all duration-1000 ease-out', shown)}>
        <span className="font-heading text-[13px] tracking-[0.3em] text-accent/70">{String(index + 1).padStart(2, '0')}</span>
        <h2 className="mt-2 font-heading text-[24px] font-light leading-snug text-white transition-colors duration-500 group-hover:text-champagne">{q}</h2>
        <span
          className={cn('mt-4 block h-px w-16 origin-left bg-gradient-to-r from-accent to-transparent transition-transform duration-1000 ease-out group-hover:w-28', inView ? 'scale-x-100' : 'scale-x-0')}
          style={{ transitionDelay: '300ms' }}
        />
      </div>
      <div className={cn('space-y-4 text-[16px] leading-relaxed text-white/70 transition-all duration-1000 ease-out', shown)} style={{ transitionDelay: '180ms' }}>
        {a.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function Questions({ items, start = 0 }) {
  // Gold line on the left fills as you read down the list
  const ref = useScrollFx((el, rect, vh) => {
    const p = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / rect.height));
    el.style.setProperty('--p', p.toFixed(3));
  });

  return (
    <section className="border-t border-white/10 py-16 lg:py-20">
      <div ref={ref} className="container relative max-w-5xl">
        <span className="absolute bottom-0 left-0 top-0 hidden w-px bg-white/10 lg:block">
          <span className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-champagne to-accent" style={{ transform: 'scaleY(var(--p, 0))' }} />
        </span>
        <div className="divide-y divide-white/10 lg:pl-8">
          {items.map((item, i) => (
            <QuestionRow key={item.q} index={start + i} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Included({ title, accent, items }) {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section className="py-12 lg:py-16">
      <div className="container max-w-5xl">
        <Reveal variant="scale" duration={1200}>
          <div className="glow-border rounded-3xl bg-white/10">
            <div
              ref={ref}
              onMouseMove={trackSpot}
              className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-noir-50 px-7 py-10 md:px-12 md:py-12"
              style={{ backgroundImage: SPOTLIGHT }}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              <span className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 animate-float rounded-full bg-accent/10 blur-[90px] motion-reduce:animate-none" />
              <h2 className="relative font-heading text-[clamp(26px,3vw,38px)] font-light leading-tight">
                {title} <span className="italic text-gold-shimmer">{accent}</span>
              </h2>
              <ul className="relative mt-9 grid gap-x-10 gap-y-5 md:grid-cols-2">
                {items.map((item, i) => (
                  <li
                    key={item}
                    className={cn(
                      'group/item flex gap-4 text-[15px] leading-relaxed text-white/75 transition-all duration-700 ease-out hover:text-white',
                      inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                    )}
                    style={{ transitionDelay: `${200 + i * 110}ms` }}
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 border border-accent bg-accent/30 transition-all duration-500 group-hover/item:rotate-[225deg] group-hover/item:scale-125 group-hover/item:bg-accent group-hover/item:shadow-[0_0_12px_rgba(230,207,156,0.9)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VisitUs({ prepare, note }) {
  return (
    <section className="py-12 lg:py-16">
      <div className={cn('container grid max-w-5xl gap-12', prepare && 'md:grid-cols-2')}>
        {prepare && (
          <Reveal variant="left">
            <h2 className="font-heading text-[26px] font-light leading-snug">{prepare.q}</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-white/70">{prepare.a}</p>
          </Reveal>
        )}
        <Reveal variant={prepare ? 'right' : 'up'} delay={prepare ? 150 : 0}>
          {note && <p className="mb-10 border-l border-accent/50 pl-5 text-[16px] italic leading-relaxed text-white/60">{note}</p>}
          <h2 className="font-heading text-[26px] font-light leading-snug">
            Visit <span className="italic text-gold-shimmer">us</span>
          </h2>
          <div className="mt-5 space-y-3 text-[16px] leading-relaxed text-white/70">
            <p>Ultimate Diamond, 19 West 47th Street, New York, NY 10036, between Fifth and Sixth Avenues.</p>
            <p>Monday to Friday, 11:00 AM to 6:30 PM. Saturday, 10:00 AM to 6:00 PM. Sunday, 10:00 AM to 5:00 PM.</p>
            <p>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="text-champagne hover:text-accent">
                646-366-8018
              </a>{' '}
              ·{' '}
              <a href={`mailto:${SITE.email}`} className="text-champagne hover:text-accent">
                {SITE.email}
              </a>
            </p>
            <p>
              <Mark to="/book-an-appointment">Book a free consultation</Mark>, in the showroom or by video.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * hero:      { title, accent, intro }
 * questions: [{ q, a: [paragraph, ...] }]   shown before the "included" card
 * included:  { title, accent, items: [string] }
 * after:     optional questions shown after the card (numbering continues)
 * prepare:   optional { q, a } shown beside "Visit us"
 * note:      optional line above "Visit us" (e.g. further reading)
 */
export default function DiamondGuide({ hero, questions, included, after, prepare, note }) {
  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir pb-16 text-white">
      <Hero {...hero} />
      <Questions items={questions} />
      <Included {...included} />
      {after && <Questions items={after} start={questions.length} />}
      <VisitUs prepare={prepare} note={note} />
    </div>
  );
}
