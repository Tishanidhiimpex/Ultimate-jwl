import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import Unfold from '../../../components/motion/Unfold';
import useInView from '../../../components/motion/useInView';
import { RING_STYLES } from '../../../data/categories';
import { cn } from '../../../utils/helpers';

const CYCLE_MS = 2500; // time each style stays highlighted before the next one

export default function ShopByStyle() {
  const [listRef, visible] = useInView({ threshold: 0.2 });
  // Highlight moves 1 → 2 → … → 6 → 1 on its own; hovering a style holds it there
  const [auto, setAuto] = useState(0);
  const [hovered, setHovered] = useState(null);
  const active = hovered ?? auto;

  useEffect(() => {
    if (!visible || hovered !== null) return undefined;
    const timer = setInterval(() => setAuto((a) => (a + 1) % RING_STYLES.length), CYCLE_MS);
    return () => clearInterval(timer);
  }, [visible, hovered]);

  return (
    <Unfold className="relative overflow-hidden bg-black py-20 text-white lg:py-28">
      {/* Soft spotlight behind the row */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 text-center lg:mb-20">
          <Reveal variant="fade" className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            Engagement
            <span className="h-px w-10 bg-accent" />
          </Reveal>
          <SplitText
            as="h2"
            className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]"
            parts={['Shop By Ring ', { t: 'Style', c: 'italic text-gold-shimmer' }]}
          />
        </div>

        {/* On large screens the circles sit on a gentle wave */}
        <ul ref={listRef} onMouseLeave={() => {
            // carry on cycling from the style that was last hovered
            if (hovered !== null) setAuto(hovered);
            setHovered(null);
          }} className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-8">
          {RING_STYLES.map((style, i) => {
            const on = i === active;
            return (
            <li
              key={style.name}
              className={cn(i % 2 === 1 && 'lg:mt-10', visible ? 'animate-rise' : 'opacity-0')}
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <Link
                to={`/ring-styles/${style.slug}`}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                className="flex flex-col items-center text-center"
              >
                <span className="relative block w-full max-w-[240px]">
                  {/* Orbit: dashed ring + gold dot circle the active photo */}
                  <span className={cn(
                      'absolute -inset-3 rounded-full border border-dashed transition-colors duration-500',
                      on ? 'animate-spin-slow border-accent/50' : 'border-accent/0'
                    )}>
                    <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_rgba(230,207,156,0.9)] transition-opacity duration-500" style={{ opacity: on ? 1 : 0 }} />
                  </span>
                  <span className={cn(
                      'relative block aspect-square overflow-hidden rounded-full border bg-noir transition-all duration-700',
                      on
                        ? 'border-accent/60 shadow-[0_30px_60px_-20px_rgba(184,151,90,0.5)]'
                        : 'border-white/10 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)]'
                    )}>
                    <img
                      src={style.image}
                      alt={`${style.name} ring`}
                      loading="lazy"
                      className={cn('h-full w-full object-cover transition-transform duration-1000 ease-out', on && 'scale-110')}
                    />
                  </span>
                </span>

                <span className={cn('mt-7 font-heading text-[26px] font-normal transition-colors', on ? 'text-champagne' : 'text-white')}>
                  {style.name}
                </span>
                <span className="mt-1 text-[14px] text-white/50">{style.text}</span>
                <span className={cn(
                    'mt-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent transition-all duration-300',
                    on ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
                  )}>
                  Explore <Icon name="arrowRight" size={13} />
                </span>
              </Link>
            </li>
            );
          })}
        </ul>
      </div>
    </Unfold>
  );
}
