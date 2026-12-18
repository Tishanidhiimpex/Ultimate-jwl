import { useEffect, useState } from 'react';
import LuxeButton from '../../../components/common/LuxeButton/LuxeButton';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import useScrollFx, { clamp01 } from '../../../components/motion/useScrollFx';
import { jewelryImage } from '../../../utils/helpers';

// Unsplash photo (free to use): couple's hands wearing wedding rings.
const HERO_IMAGE = jewelryImage('1529634597503-139d3726fed5', 1920, 1100);
const BADGE_TEXT = 'Certified Diamonds • Handcrafted Rings • ';

export default function Hero() {
  const [height, setHeight] = useState(null);

  // While scrolling away: photo sinks and zooms, text drifts up and fades (--hp goes 0 → 1)
  const heroRef = useScrollFx((el, rect) => {
    el.style.setProperty('--hp', clamp01(-rect.top / rect.height).toFixed(3));
  });

  // Fill exactly the rest of the screen below the announcement bar + header (re-measured on resize).
  useEffect(() => {
    const fit = () => {
      const el = heroRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      setHeight(Math.max(window.innerHeight - top, 560));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [heroRef]);

  return (
    <section
      ref={heroRef}
      style={height ? { minHeight: height } : undefined}
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-noir text-white"
    >
      {/* Full-width photo: zooms out on load, parallax on scroll */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, calc(var(--hp, 0) * 30%), 0) scale(calc(1 + var(--hp, 0) * 0.15))' }}
      >
        <div
          role="img"
          aria-label="Couple's hands with wedding rings"
          className="absolute inset-0 animate-hero-zoom bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
      </div>

      {/* Darken the left for the text and fade the bottom edge into the page */}
      <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/75 to-noir/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-noir/50" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] animate-float rounded-full bg-accent/15 blur-[150px]" />

      {/* Editorial hairlines */}
      <span className="pointer-events-none absolute inset-y-0 left-[6%] hidden w-px origin-top animate-line-drop bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
      <span
        className="pointer-events-none absolute inset-y-0 right-[6%] hidden w-px origin-top animate-line-drop bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block"
        style={{ animationDelay: '300ms' }}
      />

      {/* Content */}
      <div
        className="container relative py-24"
        style={{
          opacity: 'calc(1 - var(--hp, 0) * 1.7)',
          transform: 'translate3d(0, calc(var(--hp, 0) * -120px), 0)',
        }}
      >
        <Reveal variant="fade" delay={300} className="flex items-center gap-4">
          <span className="h-px w-14 origin-left animate-line-grow bg-accent" style={{ animationDelay: '300ms' }} />
          <span className="text-[11px] font-medium uppercase tracking-[0.42em] text-accent">The Bridal Collection</span>
        </Reveal>

        <SplitText
          as="h1"
          delay={450}
          step={90}
          className="mt-7 max-w-3xl font-heading text-[clamp(46px,7.2vw,104px)] font-light leading-[0.98] text-white"
          parts={['A Promise Made To Last ', { t: 'Forever', c: 'italic text-gold-shimmer' }]}
        />

        <Reveal as="p" variant="blur" delay={1100} className="mt-8 max-w-md text-[17px] font-light leading-relaxed text-white/70">
          Certified diamonds and handcrafted rings, chosen with care for the moments that matter most.
        </Reveal>

        <Reveal variant="up" delay={1300} className="mt-11 flex flex-wrap gap-4">
          <LuxeButton to="/shop/engagement-rings">Shop Engagement</LuxeButton>
          <LuxeButton to="/book-an-appointment" variant="ghost" arrow={false}>
            Book an Appointment
          </LuxeButton>
        </Reveal>
      </div>

      {/* Rotating seal */}
      <Reveal variant="scale" delay={1600} className="absolute bottom-12 right-[8%] hidden h-36 w-36 md:block">
        <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow text-white/60" aria-hidden="true">
          <defs>
            <path id="hero-seal" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
          </defs>
          <text className="fill-current font-body text-[10.5px] uppercase tracking-[0.32em]">
            <textPath href="#hero-seal">{BADGE_TEXT}</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full border border-accent/50 text-accent">
          <Icon name="diamond" size={22} />
        </span>
      </Reveal>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/50">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-0 animate-scroll-line bg-accent" />
        </span>
      </div>
    </section>
  );
}
