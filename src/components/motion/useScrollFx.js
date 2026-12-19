import { useEffect, useRef } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Scroll-linked effects without re-rendering: onFrame(el, rect, viewportHeight) runs once per
// animation frame while the element is near the viewport. Write styles / CSS variables in it.
export default function useScrollFx(onFrame) {
  const ref = useRef(null);
  const callback = useRef(onFrame);
  callback.current = onFrame;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let frame = 0;
    const run = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -300 || rect.top > vh + 300) return;
      callback.current(el, rect, vh);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };

    run();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return ref;
}

export const clamp01 = (n) => Math.min(Math.max(n, 0), 1);

// Eases in and out (0..1 -> 0..1), so scroll-driven motion starts and stops gently
export const easeInOut = (t) => t * t * (3 - 2 * t);

// Inverse of easeInOut: which input gives this output (e.g. where to scroll for an arrow click)
export const uneaseInOut = (y) => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (easeInOut(mid) < y) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};
