import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../../components/common/ProductCard/ProductCard';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import useInView from '../../../components/motion/useInView';
import { clamp01, easeInOut, uneaseInOut } from '../../../components/motion/useScrollFx';
import { PRODUCTS } from '../../../data/products';
import { cn } from '../../../utils/helpers';

const LIMIT = 10;

// Large screens with motion on: the section holds still and page scroll moves the row
const PIN_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

// Pinned row feel
const SCROLL_RATIO = 1.25; // page scroll per px of sideways travel (> 1 = calmer)
const HOLD = 0.18; // share of the viewport the section rests still at the start and at the end
const DAMPING = 0.14; // how quickly the row catches up with the page each frame (lower = softer)

// Arrow-state updater that keeps the old object when nothing changed (no re-render per frame)
const edges = (atStart, atEnd) => (prev) => (prev.atStart === atStart && prev.atEnd === atEnd ? prev : { ...prev, atStart, atEnd });

const railButton =
  'grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-noir disabled:pointer-events-none disabled:opacity-25';

// Each tab picks products automatically from the data, so new products appear without code changes
const TABS = [
  { key: 'best', label: 'Bestsellers', pick: () => [...PRODUCTS].sort((a, b) => b.reviews - a.reviews) },
  { key: 'new', label: 'New Arrivals', pick: () => [...PRODUCTS].sort((a, b) => (b.badge === 'New') - (a.badge === 'New') || b.id - a.id) },
];

export default function FeaturedProducts() {
  const tabRefs = useRef([]);
  const [gridRef, visible] = useInView({ threshold: 0.1 });
  const [tab, setTab] = useState(0);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  const products = TABS[tab].pick().slice(0, LIMIT);

  // ---------- Sideways row: progress line + arrow states ----------
  const trackRef = useRef(null);
  const [rail, setRail] = useState({ progress: 0, thumb: 100, atStart: true, atEnd: false });
  const updateRail = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setRail({
      progress: max > 0 ? el.scrollLeft / max : 0,
      thumb: Math.max((el.clientWidth / el.scrollWidth) * 100, 8),
      atStart: el.scrollLeft <= 4,
      atEnd: el.scrollLeft >= max - 4,
    });
  }, []);
  // Measure on load, on resize and whenever the tab changes (the row starts over)
  useEffect(() => {
    updateRail();
    window.addEventListener('resize', updateRail);
    return () => window.removeEventListener('resize', updateRail);
  }, [updateRail, tab]);

  // ---------- Scroll-driven row (large screens) ----------
  // The wrapper is made taller by the row's sideways distance and the section sticks
  // inside it. While it is stuck, page scroll slides the row left (it runs off both
  // edges of the screen), the gold line shows how far along it is, and each piece
  // rises into place as it comes in from the right. Then the page scrolls on.
  const wrapRef = useRef(null);
  const sectionRef = useRef(null);
  const thumbRef = useRef(null);
  const [pin, setPin] = useState(null); // { distance, travel, hold, top, height, thumb } while on
  const pinned = pin !== null;

  useEffect(() => {
    const mq = window.matchMedia?.(PIN_QUERY);
    const measure = () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!mq?.matches || !track || !section) return setPin(null);
      const last = track.lastElementChild;
      const distance = last ? Math.max(0, last.offsetLeft + last.offsetWidth - track.clientWidth) : 0;
      const header = document.querySelector('header')?.offsetHeight ?? 80;
      const vh = window.innerHeight;
      const height = section.offsetHeight;
      // Centred below the header when it fits, otherwise its bottom meets the screen's
      const top = height <= vh - header ? Math.max(header, (vh - height) / 2) : vh - height;
      const thumb = Math.max((track.clientWidth / (track.clientWidth + distance)) * 100, 8);
      const travel = Math.round(distance * SCROLL_RATIO);
      const hold = Math.round(vh * HOLD);
      return setPin(distance > 0 ? { distance, travel, hold, top, height, thumb } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [tab]);

  useEffect(() => {
    if (!pin) return undefined;
    let frame = 0;
    let target = 0; // where the page scroll says the row should be (0..1)
    let p = null; // where the row is drawn; glides towards target so wheel steps feel smooth
    const draw = () => {
      const track = trackRef.current;
      if (!track) return;
      track.style.transform = `translate3d(${-p * pin.distance}px, 0, 0)`;
      if (thumbRef.current) thumbRef.current.style.left = `${p * (100 - pin.thumb)}%`;
      setRail(edges(p < 0.01, p > 0.99));
      // Pieces entering from the right rise and brighten into place
      const vw = window.innerWidth;
      Array.from(track.children).forEach((li) => {
        const card = li.firstElementChild;
        if (!card) return;
        const q = clamp01((vw - li.getBoundingClientRect().left) / (vw * 0.28));
        card.style.transform = q < 1 ? `translateY(${(1 - q) * 28}px)` : '';
        card.style.opacity = q < 1 ? String(0.25 + 0.75 * q) : '';
      });
    };
    const run = () => {
      frame = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      target = easeInOut(clamp01((pin.top - wrap.getBoundingClientRect().top - pin.hold) / pin.travel));
      const diff = target - (p ?? target);
      p = p === null || Math.abs(diff * pin.distance) < 0.5 ? target : p + diff * DAMPING;
      draw();
      if (p !== target) frame = requestAnimationFrame(run);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    const track = trackRef.current;
    if (track) track.scrollLeft = 0;
    run();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      if (!track) return;
      track.style.transform = '';
      Array.from(track.children).forEach((li) => {
        if (!li.firstElementChild) return;
        li.firstElementChild.style.transform = '';
        li.firstElementChild.style.opacity = '';
      });
    };
  }, [pin]);

  const slide = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const wrap = wrapRef.current;
    if (pinned && wrap) {
      // Pinned: scroll the page to the point where the row has moved one screen along
      const now = clamp01((pin.top - wrap.getBoundingClientRect().top - pin.hold) / pin.travel);
      const goal = clamp01(easeInOut(now) + (dir * el.clientWidth * 0.8) / pin.distance);
      const top = wrap.getBoundingClientRect().top + window.scrollY - pin.top + pin.hold + uneaseInOut(goal) * pin.travel;
      if (window.__lenis) window.__lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: 'smooth' });
    } else el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  // Move the gold pill under the active tab
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[tab];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [tab]);

  return (
    <div ref={wrapRef} style={pin ? { height: pin.height + pin.travel + pin.hold * 2 } : undefined}>
      <section
        ref={sectionRef}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--lx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--ly", `${e.clientY - r.top}px`);
        }}
        className={cn("group/light relative pb-12 pt-20 lg:pb-14 lg:pt-28", pinned && "sticky")}
        style={pinned ? { top: pin.top } : undefined}
      >
        {/* Soft gold light that follows the cursor across the section */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/light:opacity-100" style={{ background: "radial-gradient(520px circle at var(--lx, 50%) var(--ly, 50%), rgba(184,151,90,0.11), transparent 60%)" }} />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[150px]" />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
          {/* Heading + tabs */}
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal variant="fade" className="flex items-center gap-3">
                <span className="h-px w-10 bg-accent" />
                <Icon name="diamond" size={14} className="text-accent" />
                <span className="text-[11px] font-medium uppercase tracking-wide4 text-accent">Most Loved</span>
              </Reveal>
              <SplitText as="h2" className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]" parts={['Our ', { t: 'Signature', c: 'italic text-gold-shimmer' }, ' Pieces']} />
              <Reveal as="p" variant="blur" delay={250} className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
                Customer favourites and the newest additions to our collection, handpicked for you.
              </Reveal>
            </div>

            {/* Tabs with sliding pill */}
            <Reveal variant="up" delay={350} className="self-start lg:self-auto">
              <div role="tablist" className="relative inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur">
                <span
                  className="absolute inset-y-1.5 rounded-full bg-accent shadow-[0_8px_30px_-8px_rgba(184,151,90,0.7)] transition-all duration-500 ease-out"
                  style={{ left: pill.left, width: pill.width }}
                />
                {TABS.map((t, i) => (
                  <button
                    key={t.key}
                    ref={(el) => (tabRefs.current[i] = el)}
                    role="tab"
                    aria-selected={tab === i}
                    onClick={() => setTab(i)}
                    className={cn(
                      'relative z-10 whitespace-nowrap rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:px-7',
                      tab === i ? 'text-noir' : 'text-white/60 hover:text-white'
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Products: a wide row that scrolls sideways (swipe, trackpad, drag bar or arrows),
          pieces on black with no frame. Re-animates on tab change. */}
        <div ref={gridRef} className="relative mx-auto max-w-[1600px] lg:px-12">
          <ul
            key={TABS[tab].key}
            ref={trackRef}
            onScroll={updateRail}
            className={cn('no-scrollbar flex gap-6 px-5 pb-2 sm:px-8 lg:gap-10 lg:px-0', pinned ? 'overflow-visible will-change-transform' : 'snap-x snap-mandatory overflow-x-auto scroll-smooth')}
          >
            {products.map((p, i) => (
              <li
                key={p.id}
                className={cn('w-[70%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-[calc((100%-10rem)/5)]', visible ? 'animate-rise' : 'opacity-0')}
                style={{ animationDelay: `${Math.min(i, 6) * 110}ms` }}
              >
                <ProductCard product={p} dark />
              </li>
            ))}
          </ul>

          {/* Progress line + arrows */}
          <div className="mt-7 flex items-center gap-6 px-5 sm:px-8 lg:px-0">
            <div className="relative h-px flex-1 bg-white/10">
              <span
                ref={thumbRef}
                className={cn('absolute -top-px h-[2px] rounded-full bg-gradient-to-r from-accent-dark to-champagne', !pinned && 'transition-[left] duration-150')}
                style={pinned ? { width: `${pin.thumb}%` } : { width: `${rail.thumb}%`, left: `${rail.progress * (100 - rail.thumb)}%` }}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => slide(-1)} disabled={rail.atStart} aria-label="Previous pieces" className={railButton}>
                <Icon name="chevronLeft" size={18} />
              </button>
              <button onClick={() => slide(1)} disabled={rail.atEnd} aria-label="Next pieces" className={railButton}>
                <Icon name="chevronRight" size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="container relative">
          {/* View all */}
          <Reveal variant="up" className="mt-8 flex justify-center">
            {/* Quiet link: a gold line draws under the words and the arrow disc fills on hover */}
            <Link to="/shop" className="group/all inline-flex items-center gap-4 text-[12px] font-medium uppercase tracking-[0.24em] text-white/85 transition-colors duration-500 hover:text-champagne">
              <span className="relative pb-1.5">
                View All Jewelry
                <span className="absolute bottom-0 left-0 h-px w-full bg-white/20" />
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover/all:scale-x-100" />
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 text-accent transition-all duration-500 group-hover/all:border-accent group-hover/all:bg-accent group-hover/all:text-noir">
                <Icon name="arrowRight" size={15} className="transition-transform duration-500 group-hover/all:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
