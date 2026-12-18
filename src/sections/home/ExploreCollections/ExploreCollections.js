import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import { CATEGORIES } from '../../../data/categories';
import { getProductsByCategory } from '../../../data/products';
import { cn } from '../../../utils/helpers';

const pad = (n) => String(n + 1).padStart(2, '0');

// A list of collections. On desktop, hovering a row shows that collection's photo in a frame
// that trails the cursor, tilting with the direction of movement. On phones each row shows a thumbnail.
export default function ExploreCollections() {
  const listRef = useRef(null);
  const frameRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const list = listRef.current;
    const frame = frameRef.current;
    if (!list || !frame || !window.matchMedia?.('(pointer: fine)').matches) return undefined;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let raf = 0;
    let first = true;

    const loop = () => {
      const dx = target.x - pos.x;
      pos.x += dx * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      const tilt = Math.max(-12, Math.min(12, dx * 0.08)); // lean into the movement
      frame.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      const r = list.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (first) {
        pos.x = target.x;
        pos.y = target.y;
        first = false;
      }
    };
    const onLeave = () => {
      first = true;
    };

    raf = requestAnimationFrame(loop);
    list.addEventListener('mousemove', onMove);
    list.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener('mousemove', onMove);
      list.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="container">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
              <span className="h-px w-10 bg-accent" />
              <Icon name="diamond" size={14} className="text-accent" />
              Collections
            </Reveal>
            <SplitText as="h2" className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]" parts={['Explore the ', { t: 'Collections', c: 'italic text-gold-shimmer' }]} />
          </div>
          <Reveal as="p" variant="blur" delay={200} className="max-w-sm text-[15px] leading-relaxed text-white/60">
            Hover a collection to take a closer look.
          </Reveal>
        </div>

        <div ref={listRef} className="relative" onMouseLeave={() => setActive(null)}>
          {/* Floating photo that trails the cursor (desktop) */}
          <div
            ref={frameRef}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute left-0 top-0 z-20 hidden h-[300px] w-[240px] transition-opacity duration-300 lg:block',
              active === null ? 'opacity-0' : 'opacity-100'
            )}
          >
            <div className={cn('relative h-full w-full overflow-hidden rounded-2xl border border-accent/40 bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500', active === null ? 'scale-75' : 'scale-100')}>
              {CATEGORIES.map((c, i) => (
                <img
                  key={c.slug}
                  src={c.image}
                  alt=""
                  className={cn('absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out', i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0')}
                />
              ))}
              <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_45%,rgba(0,0,0,0.5))]" />
            </div>
          </div>

          <ul className="border-t border-white/10">
            {CATEGORIES.map((c, i) => {
              const on = active === i;
              const count = getProductsByCategory(c.slug).length;
              return (
                <Reveal as="li" key={c.slug} variant="up" delay={i * 90} className="border-b border-white/10">
                  <Link
                    to={`/shop/${c.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex items-center gap-5 overflow-hidden py-6 md:gap-8 md:py-7"
                  >
                    {/* gold wash that sweeps in from the left on hover */}
                    <span className={cn('pointer-events-none absolute inset-0 origin-left bg-gradient-to-r from-accent/[0.08] to-transparent transition-transform duration-700 ease-out', on ? 'scale-x-100' : 'scale-x-0')} />

                    <span className={cn('relative w-8 text-[12px] tracking-[0.2em] transition-colors duration-500', on ? 'text-accent' : 'text-white/35')}>{pad(i)}</span>

                    {/* phones: inline thumbnail */}
                    <img src={c.image} alt="" loading="lazy" className="relative h-14 w-14 shrink-0 rounded-full border border-white/10 bg-black object-cover lg:hidden" />

                    <span
                      className={cn(
                        'relative font-heading text-[clamp(30px,4.6vw,64px)] font-light leading-none transition-all duration-500 ease-out',
                        on ? 'translate-x-4 italic text-champagne' : 'text-white'
                      )}
                    >
                      {c.name}
                    </span>

                    <span className="relative ml-auto hidden max-w-xs text-right text-[13px] leading-relaxed text-white/45 xl:block">{c.description}</span>

                    <span className="relative hidden whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-white/45 sm:block">
                      {count} {count === 1 ? 'piece' : 'pieces'}
                    </span>

                    <span
                      className={cn(
                        'relative grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500',
                        on ? '-rotate-45 border-accent bg-accent text-noir' : 'border-white/20 text-white'
                      )}
                    >
                      <Icon name="arrowRight" size={16} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
