import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import Unfold from '../../../components/motion/Unfold';
import useInView from '../../../components/motion/useInView';
import useScrollFx, { clamp01, easeInOut as ease, uneaseInOut as unease } from '../../../components/motion/useScrollFx';
import { DIAMOND_SHAPES } from '../../../data/categories';
import ShapeIcon from '../../../components/common/ShapeIcon/ShapeIcon';
import { cn } from '../../../utils/helpers';

const AUTO_SLIDE_MS = 2500; // time between automatic slides
const GAP = 16; // gap-4 between cards, in px

// Pinned slider feel
const SCROLL_RATIO = 1.25; // page scroll per px of sideways travel (> 1 = calmer)
const HOLD = 0.18; // share of the viewport the section rests still at the start and at the end
const DAMPING = 0.14; // how quickly the cards catch up with the page each frame (lower = softer)

const navButton =
  'grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-noir disabled:pointer-events-none disabled:opacity-25';

export default function ShopByShape() {
  const trackRef = useRef(null);
  const [listRef, visible] = useInView({ threshold: 0.15 });
  const [scroll, setScroll] = useState({
    progress: 0,
    thumb: 1,
    atStart: true,
    atEnd: false,
  });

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

  // ---------- Scroll-driven slider ----------
  // The wrapper is made taller by the track's sideways distance and the section
  // inside it sticks below the header. While it is stuck, scrolling the page moves
  // the cards sideways; once the last card is in view the page scrolls on as usual.
  // While this is on, auto slide and mouse drag are off (the page scroll drives the
  // track) and the arrows scroll the page to the matching point.
  const [pin, setPin] = useState(null); // { distance, travel, hold, top, height } while on, null when off
  const pinned = pin !== null;

  // Measure: how far the track can move, and where the section should stick
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const measure = () => {
      const track = trackRef.current;
      const section = stickyRef.current;
      if (!track || !section) return;
      const distance = track.scrollWidth - track.clientWidth;
      const header = document.querySelector('header')?.offsetHeight ?? 80;
      const top = Math.max(header, (window.innerHeight - section.offsetHeight) / 2);
      const hold = Math.round(window.innerHeight * HOLD);
      const travel = Math.round(distance * SCROLL_RATIO);
      setPin(distance > 0 ? { distance, travel, hold, top, height: section.offsetHeight } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Page scroll -> target track position. The cards glide towards it (see the loop below),
  // so the motion stays smooth even when the wheel scrolls in steps.
  const target = useRef(0);
  const glide = useRef(0);
  const pinWrapRef = useScrollFx((el, rect) => {
    const track = trackRef.current;
    if (!pinRef.current || !track) return;
    const { travel, hold, top } = pinRef.current;
    const t = clamp01((top - rect.top - hold) / travel);
    target.current = ease(t) * (track.scrollWidth - track.clientWidth);
    if (!glide.current) glide.current = requestAnimationFrame(step);
  });
  const step = () => {
    const track = trackRef.current;
    if (!track) {
      glide.current = 0;
      return;
    }
    const diff = target.current - track.scrollLeft;
    if (Math.abs(diff) < 0.5) {
      track.scrollLeft = target.current;
      glide.current = 0;
      return;
    }
    track.scrollLeft += diff * DAMPING;
    glide.current = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(glide.current), []);
  const stickyRef = useRef(null);
  const pinRef = useRef(null);
  pinRef.current = pin;

  const slide = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.min(Math.max(el.scrollLeft + direction * el.clientWidth * 0.8, 0), max);
    const wrap = pinWrapRef.current;
    if (pin && wrap && max > 0) {
      const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
      const top = wrapTop - pin.top + pin.hold + unease(target / max) * pin.travel;
      if (window.__lenis) window.__lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: 'smooth' });
    } else
      el.scrollBy({
        left: direction * el.clientWidth * 0.8,
        behavior: 'smooth',
      });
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
    if (!visible || paused || dragging || pinned) return undefined;
    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      if (atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: stepSize(), behavior: 'smooth' });
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [visible, paused, dragging, pinned]);

  // ---------- Mouse drag to scroll (touch devices already swipe natively) ----------
  const drag = useRef({ startX: 0, startLeft: 0, moved: false });

  const onMouseDown = (e) => {
    if (e.button !== 0 || pinned) return;
    drag.current = {
      startX: e.clientX,
      startLeft: trackRef.current.scrollLeft,
      moved: false,
    };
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
      if (step)
        el.scrollTo({
          left: Math.round(el.scrollLeft / step) * step,
          behavior: 'smooth',
        });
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
    <div ref={pinWrapRef} style={pin ? { height: pin.height + pin.travel + pin.hold * 2 } : undefined}>
      <div ref={stickyRef} className={pinned ? 'sticky' : undefined} style={pinned ? { top: pin.top } : undefined}>
        <Unfold className="relative overflow-hidden bg-noir-50 py-20 lg:py-28">
          <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[620px] rounded-full bg-accent/10 blur-[140px]" />

          <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
            {/* Heading + arrows */}
            <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <Reveal variant="fade" className="flex items-center gap-3">
                  <span className="h-px w-10 bg-accent" />
                  <Icon name="diamond" size={14} className="text-accent" />
                  <span className="text-[11px] font-medium uppercase tracking-wide4 text-accent">Find Your Stone</span>
                </Reveal>
                <SplitText as="h2" className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]" parts={['Shop Diamonds By ', { t: 'Shape', c: 'italic text-gold-shimmer' }]} />
                <Reveal as="p" variant="blur" delay={250} className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
                  Every cut reflects light differently. Choose the silhouette that speaks to you.
                </Reveal>
              </div>

              <Reveal variant="up" delay={350} className="flex items-center gap-3">
                <span className="mr-2 font-heading text-[18px] italic text-white/50">
                  <span className="text-accent">{String(DIAMOND_SHAPES.length).padStart(2, '0')}</span> Shapes
                </span>
                <button onClick={() => slide(-1)} disabled={scroll.atStart} aria-label="Previous shapes" className={navButton}>
                  <Icon name="chevronLeft" size={20} />
                </button>
                <button onClick={() => slide(1)} disabled={scroll.atEnd} aria-label="Next shapes" className={navButton}>
                  <Icon name="chevronRight" size={20} />
                </button>
              </Reveal>
            </div>

            {/* Slider (works for any number of shapes) */}
            <div ref={listRef}>
              <ul
                ref={trackRef}
                onScroll={updateScroll}
                onMouseDown={onMouseDown}
                onClickCapture={onClickCapture}
                onDragStart={(e) => e.preventDefault()}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className={cn(
                  'no-scrollbar -mx-1 flex gap-4 px-1 pb-3 pt-3',
                  pinned ? 'overflow-hidden' : 'overflow-x-auto',
                  // While dragging: no snapping/smooth scroll so the track follows the mouse exactly
                  pinned ? '' : dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory scroll-smooth'
                )}
              >
                {DIAMOND_SHAPES.map((shape, i) => (
                  <li
                    key={shape.name}
                    className={cn('w-[150px] shrink-0 snap-start sm:w-[170px] lg:w-[calc((100%-6rem)/7)]', visible ? 'animate-rise' : 'opacity-0')}
                    style={{ animationDelay: `${Math.min(i, 8) * 80}ms` }}
                  >
                    <Link
                      to={`/shop?shape=${encodeURIComponent(shape.name)}`}
                      className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-noir px-4 pb-6 pt-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_24px_50px_-24px_rgba(184,151,90,0.55)]"
                    >
                      {/* Glow rises from the bottom on hover */}
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-accent/20 to-transparent transition-all duration-700 group-hover:h-full" />

                      {/* Shape: draws itself in gold line when the cards appear; on hover the dashed
                          ring spins and the stone turns once in 3D and sparkles */}
                      <span className="relative grid h-24 w-24 place-items-center rounded-full bg-black shadow-[inset_0_0_30px_rgba(184,151,90,0.12)]">
                        <span className="absolute inset-0 rounded-full border border-dashed border-accent/0 transition-colors duration-500 group-hover:animate-spin-slow group-hover:border-accent/60" />
                        <span className="block transition-transform duration-500 group-hover:scale-110">
                          <ShapeIcon
                            shape={shape.name}
                            draw={visible}
                            delay={300 + Math.min(i, 8) * 120}
                            className="shape-turn h-16 w-16 transition-[filter] duration-500 group-hover:drop-shadow-[0_0_14px_rgba(230,207,156,0.55)]"
                          />
                        </span>
                      </span>

                      <span className="relative mt-5 font-heading text-[22px] font-normal leading-none text-white">{shape.name}</span>
                      <span className="relative mt-3 h-px w-6 bg-accent transition-all duration-500 group-hover:w-12" />
                      <span className="relative mt-3 flex translate-y-2 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        Shop <Icon name="arrowRight" size={12} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Progress bar */}
            <div className="relative mt-10 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <span
                className={cn('absolute inset-y-0 rounded-full bg-gradient-to-r from-accent-dark to-champagne', !pinned && 'transition-[left] duration-150')}
                style={{
                  width: `${thumbWidth}%`,
                  left: `${scroll.progress * (100 - thumbWidth)}%`,
                }}
              />
            </div>
          </div>
        </Unfold>
      </div>
    </div>
  );
}
