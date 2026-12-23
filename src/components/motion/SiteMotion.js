import { useEffect, useRef, useState } from 'react';
import { SITE } from '../../constants/site';

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Page curtain: a black panel with the brand name lifts off each new page.
   A diamond draws itself line by line above the name and flashes before the panel lifts. */
/* ------------------------------------------------------------------ */
export function PageCurtain({ routeKey }) {
  return (
    <div key={routeKey} aria-hidden="true" className="page-curtain pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-black">
      <div className="flex flex-col items-center gap-4">
        <svg viewBox="0 0 48 40" className="curtain-gem mb-1 h-12 w-14 overflow-visible" fill="none" stroke="#e6cf9c" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
          {[
            'M10 4 H38 L46 14 L24 37 L2 14 Z', // outline
            'M2 14 H46', // girdle
            'M10 4 L16 14 L24 4 L32 14 L38 4', // crown facets
            'M16 14 L24 37 L32 14', // pavilion facets
          ].map((d, i) => (
            <path key={d} d={d} pathLength="1" style={{ '--i': i }} />
          ))}
        </svg>
        <span className="page-curtain__brand font-heading text-[clamp(22px,3vw,34px)] uppercase text-white">{SITE.name}</span>
        <span className="page-curtain__line h-px w-40 bg-gradient-to-r from-transparent via-accent to-transparent" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Automatic scroll reveals for inner pages                            */
/* ------------------------------------------------------------------ */
// Elements that can animate. Only the innermost matches are kept, so a card's photo and
// text come in one after another rather than the whole card moving as one block.
const CANDIDATES = [
  'h1', 'h2', 'h3', 'p', 'img', 'li', 'label', 'table', 'blockquote', 'dl',
  '.grid > *', 'form > *', 'article', 'aside', 'nav[aria-label="Breadcrumb"]',
].map((s) => `main ${s}`).join(',');

// Things that already animate themselves, or must never be hidden
const SKIP = '.reveal, .split, .curtain, .theme-dark, [data-no-reveal], .sr-only';

const MAX_ELEMENTS = 220;

function kindOf(el) {
  if (/^H[12]$/.test(el.tagName)) return 'heading';
  if (el.tagName === 'IMG') return 'image';
  return 'up';
}

export function useAutoReveal(routeKey) {
  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const main = document.querySelector('main');
    if (!main) return undefined;

    // Wait a frame so the new page has rendered
    let observer;
    const frame = requestAnimationFrame(() => {
      const all = [...main.querySelectorAll(CANDIDATES)].filter((el) => {
        if (el.closest(SKIP)) return false;
        // skip hidden panels (e.g. a closed mobile filter drawer) and fixed overlays
        if (!el.getClientRects().length) return false;
        for (let p = el; p && p !== main; p = p.parentElement) {
          if (getComputedStyle(p).position === 'fixed') return false;
        }
        return true;
      });
      const set = new Set(all);
      // keep the innermost candidates only
      const chosen = all.filter((el) => ![...el.querySelectorAll('*')].some((c) => set.has(c))).slice(0, MAX_ELEMENTS);

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
          // stagger whatever enters the screen together, top to bottom
          visible.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
          visible.forEach((el, i) => {
            el.style.setProperty('--ar-delay', `${Math.min(i, 8) * 70}ms`);
            el.classList.add('is-in');
            observer.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );

      chosen.forEach((el) => {
        el.dataset.ar = kindOf(el);
        el.classList.add('auto-reveal');
        observer.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      // never leave anything hidden behind
      document.querySelectorAll('main .auto-reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));
    };
  }, [routeKey]);
}

/* ------------------------------------------------------------------ */
/* Gold cursor ring + dot (mouse/trackpad only)                        */
/* ------------------------------------------------------------------ */
export function CursorFollower() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches && !reducedMotion());

  useEffect(() => {
    if (!enabled) return undefined;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const pos = { x: -100, y: -100 };
    const lag = { x: -100, y: -100 };
    let frame = 0;

    const loop = () => {
      // ring eases after the pointer; dot follows exactly
      lag.x += (pos.x - lag.x) * 0.18;
      lag.y += (pos.y - lag.y) * 0.18;
      ring.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      ring.classList.remove('is-hidden');
      dot.classList.remove('is-hidden');
    };
    const onOver = (e) => {
      const t = e.target;
      // "View" over product photos (an image inside a link), or anything marked data-cursor="view"
      const view = (t.tagName === 'IMG' && t.closest?.('a')) || t.closest?.('[data-cursor="view"]');
      const link = t.closest?.('a, button, [role="button"], label, select, input[type="checkbox"], input[type="radio"]');
      ring.classList.toggle('is-view', !!view);
      ring.classList.toggle('is-link', !view && !!link);
      ring.textContent = view ? 'View' : '';
    };
    const onLeave = () => {
      ring.classList.add('is-hidden');
      dot.classList.add('is-hidden');
    };

    frame = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring is-hidden" />
      <div ref={dotRef} aria-hidden="true" className="cursor-dot is-hidden" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Smooth (inertial) scrolling on desktop                              */
/* ------------------------------------------------------------------ */
// Phones keep native touch scrolling. Inner scroll areas can opt out with data-lenis-prevent.
export function useSmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    if (!fine || reducedMotion()) return undefined;

    let lenis;
    let frame = 0;
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
      window.__lenis = lenis;
      const raf = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
      delete window.__lenis;
    };
  }, []);
}

// Scroll helpers that work with or without smooth scrolling
export const scrollToTop = (immediate = false) => {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
};
export const scrollToElement = (el, offset = -70) => {
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
};
export const setScrollLocked = (locked) => {
  if (!window.__lenis) return;
  if (locked) window.__lenis.stop();
  else window.__lenis.start();
};

/* ------------------------------------------------------------------ */
/* Magnetic elements: anything with data-magnetic leans toward the pointer */
/* ------------------------------------------------------------------ */
export function useMagnetic() {
  useEffect(() => {
    if (!window.matchMedia?.('(pointer: fine)').matches || reducedMotion()) return undefined;
    let current = null;

    const reset = (el) => {
      if (el) el.style.transform = '';
    };
    const onMove = (e) => {
      const el = e.target.closest?.('[data-magnetic]');
      if (el !== current) {
        reset(current);
        current = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const strength = Number(el.dataset.magnetic) || 0.3;
      const dx = (e.clientX - (r.left + r.width / 2)) * strength;
      const dy = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    };
    const onLeaveWindow = () => {
      reset(current);
      current = null;
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      reset(current);
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* Page transitions between inner pages                                */
/* ------------------------------------------------------------------ */
// On every route change (except the home page, which has its own curtain):
// a thin gold bar sweeps across the top, and the new page eases up and in.
// The page is not remounted: only a CSS animation is replayed on <main>, so page state is kept.
export function RouteTransition({ routeKey }) {
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      // no transition on the very first load
      first.current = false;
      return;
    }
    if (routeKey === '/' || reducedMotion()) return;
    const main = document.querySelector('main');
    if (!main) return;
    main.classList.remove('page-enter');
    void main.offsetWidth; // restart the animation
    main.classList.add('page-enter');
  }, [routeKey]);

  if (routeKey === '/') return null;
  return <div key={routeKey} aria-hidden="true" className="route-bar pointer-events-none fixed left-0 top-0 z-[71] h-[2px] w-full origin-left" />;
}
