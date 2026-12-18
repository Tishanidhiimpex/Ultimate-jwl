import { useEffect, useRef } from 'react';

// Speeds up a CSS marquee (animate-marquee) while the page is being scrolled, then eases it
// back to its normal pace. Attach the returned ref to the element that has the animation.
export default function useMarqueeBoost({ max = 6, sensitivity = 0.12 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !el.getAnimations) return undefined;

    let lastY = window.scrollY;
    let rate = 1;
    let target = 1;
    let frame = 0;

    const tick = () => {
      const y = window.scrollY;
      const speed = Math.abs(y - lastY);
      lastY = y;
      target = 1 + Math.min(speed * sensitivity, max);
      // ease toward the target so the change feels smooth
      rate += (target - rate) * 0.08;
      el.getAnimations().forEach((a) => {
        a.playbackRate = rate;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [max, sensitivity]);

  return ref;
}
