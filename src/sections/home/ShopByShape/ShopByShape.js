import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import { DIAMOND_SHAPES } from '../../../data/categories';
import { cn } from '../../../utils/helpers';

const reveal = (visible) =>
  cn('transition-all duration-700 ease-out', visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0');

const AUTO_SLIDE_MS = 2500; // time between automatic slides
const GAP = 16; // gap-4 between cards, in px

const navButton =
  'grid h-12 w-12 place-items-center rounded-full border border-primary/20 bg-white text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-30';

export default function ShopByShape() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [scroll, setScroll] = useState({ progress: 0, thumb: 1, atStart: true, atEnd: false });

  // Reveal on scroll into view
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

  // Track slider position for the progress bar and arrow states
  const updateScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScroll({
      progress: max > 0 ? el.scrollLeft / max : 0,
      thumb: el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft >= max - 2,
    });
  }, []);

  useEffect(() => {
    updateScroll();
    window.addEventListener('resize', updateScroll);
    return () => window.removeEventListener('resize', updateScroll);
  }, [updateScroll]);

  const slide = (direction) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  // Width of one card + gap (one "step" of the slider)
  const stepSize = () => {
    const card = trackRef.current?.firstElementChild;
    return card ? card.offsetWidth + GAP : 0;
  };

  // ---------- Auto slide: one card at a time, loops back to the start ----------
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!visible || paused || dragging) return undefined;
    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      if (atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: stepSize(), behavior: 'smooth' });
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [visible, paused, dragging]);

  // ---------- Mouse drag to scroll (touch devices already swipe natively) ----------
  const drag = useRef({ startX: 0, startLeft: 0, moved: false });

  const onMouseDown = (e) => {
    if (e.button !== 0) return;
    drag.current = { startX: e.clientX, startLeft: trackRef.current.scrollLeft, moved: false };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return undefined;
    const el = trackRef.current;

    const onMove = (e) => {
      const dx = e.clientX - drag.current.startX;
      if (Math.abs(dx) > 5) drag.current.moved = true;
      el.scrollLeft = drag.current.startLeft - dx;
    };
    const onUp = () => {
      setDragging(false);
      // Snap to the nearest card after letting go
      const step = stepSize();
      if (step) el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: 'smooth' });
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [dragging]);

  // A drag should not count as a click on a card
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const thumbWidth = Math.max(scroll.thumb * 100, 8);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-soft py-14 lg:py-16">
      <div className="container">
        {/* Heading + arrows */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className={cn('flex items-center gap-3', reveal(visible))}>
              <span className="h-px w-10 bg-accent" />
              <Icon name="diamond" size={14} className="text-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-wide4 text-accent-dark">Find Your Stone</span>
            </span>
            <h2
              className={cn('mt-4 text-[clamp(34px,4vw,50px)] font-medium leading-[1.1]', reveal(visible))}
              style={{ transitionDelay: '100ms' }}
            >
              Shop Diamonds By <span className="italic text-accent-dark">Shape</span>
            </h2>
            <p
              className={cn('mt-4 max-w-md text-[15px] text-ink/65', reveal(visible))}
              style={{ transitionDelay: '200ms' }}
            >
              Every cut reflects light differently. Choose the silhouette that speaks to you.
            </p>
          </div>

          <div className={cn('flex items-center gap-3', reveal(visible))} style={{ transitionDelay: '300ms' }}>
            <span className="mr-2 text-[12px] font-medium uppercase tracking-[0.18em] text-muted">
              {DIAMOND_SHAPES.length} Shapes
            </span>
            <button onClick={() => slide(-1)} disabled={scroll.atStart} aria-label="Previous shapes" className={navButton}>
              <Icon name="chevronLeft" size={20} />
            </button>
            <button onClick={() => slide(1)} disabled={scroll.atEnd} aria-label="Next shapes" className={navButton}>
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>

        {/* Slider (works for any number of shapes) */}
        <ul
          ref={trackRef}
          onScroll={updateScroll}
          onMouseDown={onMouseDown}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={cn(
            'no-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-2 pt-2',
            // While dragging: no snapping/smooth scroll so the track follows the mouse exactly
            dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          )}
        >
          {DIAMOND_SHAPES.map((shape, i) => (
            <li
              key={shape.name}
              className={cn('w-[150px] shrink-0 snap-start sm:w-[170px] lg:w-[calc((100%-6rem)/7)]', reveal(visible))}
              style={{ transitionDelay: `${250 + Math.min(i, 8) * 60}ms` }}
            >
              <Link
                to="/shop/engagement-rings"
                className="group flex h-full flex-col items-center rounded-2xl border border-line bg-white px-4 pb-5 pt-7 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_40px_-22px_rgba(15,28,46,0.45)]"
              >
                {/* Shape in a circle: circle turns navy and the outline redraws on hover */}
                <span className="relative grid h-24 w-24 place-items-center rounded-full bg-soft transition-colors duration-500 group-hover:bg-primary">
                  <span className="absolute inset-1.5 rounded-full border border-dashed border-accent/0 transition-colors duration-500 group-hover:border-accent/40" />
                  <svg viewBox="0 0 48 48" aria-hidden="true" className="h-12 w-12 fill-none stroke-accent-dark stroke-[1.5] transition-colors duration-500 group-hover:stroke-accent">
                    <path d={shape.path} pathLength="1" strokeDasharray="1" className="group-hover:animate-draw" />
                  </svg>
                </span>

                <span className="mt-5 font-heading text-[21px] font-medium leading-none text-primary">{shape.name}</span>
                <span className="mt-3 h-px w-6 bg-accent transition-all duration-500 group-hover:w-12" />
                <span className="mt-3 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dark opacity-0 transition-all duration-500 group-hover:opacity-100">
                  Shop <Icon name="arrowRight" size={12} />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Progress bar */}
        <div className="relative mt-8 h-[2px] w-full overflow-hidden rounded-full bg-primary/10">
          <span
            className="absolute inset-y-0 rounded-full bg-accent transition-[left] duration-150"
            style={{ width: `${thumbWidth}%`, left: `${scroll.progress * (100 - thumbWidth)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
