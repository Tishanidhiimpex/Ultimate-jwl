import { useEffect, useRef, useState } from 'react';
import Icon from '../common/Icon/Icon';
import { scrollToTop } from './SiteMotion';
import useInView from './useInView';
import { cn } from '../../utils/helpers';

// Small touches: a diamond divider between home page sections, and a back-to-top button on every page.

/* ------------------------------------------------------------------ */
/* Diamond divider between sections                                    */
/* ------------------------------------------------------------------ */
// A small diamond draws its own outline, then gold lines grow out of it to both sides.
export function GemDivider() {
  const [ref, inView] = useInView({ threshold: 0.6 });
  return (
    <div ref={ref} aria-hidden="true" className="container flex items-center justify-center gap-4 py-6">
      <span className={cn('h-px w-full max-w-[220px] origin-right bg-gradient-to-l from-accent/70 to-transparent transition-transform duration-1000 ease-out', inView ? 'scale-x-100' : 'scale-x-0')} style={{ transitionDelay: '500ms' }} />
      <svg viewBox="0 0 40 32" className={cn('h-7 w-9 shrink-0 transition-transform duration-700', inView && 'gem-divider-bob')} fill="none">
        <path
          d="M4 11 L12 3 H28 L36 11 L20 29 Z M4 11 H36 M12 3 L16 11 L20 3 L24 11 L28 3 M16 11 L20 29 L24 11"
          stroke="#e6cf9c"
          strokeWidth="1.2"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={inView ? 0 : 1}
          style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.65,0,0.35,1)' }}
        />
      </svg>
      <span className={cn('h-px w-full max-w-[220px] origin-left bg-gradient-to-r from-accent/70 to-transparent transition-transform duration-1000 ease-out', inView ? 'scale-x-100' : 'scale-x-0')} style={{ transitionDelay: '500ms' }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Back-to-top button                                                  */
/* ------------------------------------------------------------------ */
// Appears once you scroll down a little (past the hero on the home page). A thin gold ring around it fills as you read down
// the page; the arrow lifts on hover. Hides near the footer, which has its own back-to-top.
const RING = 2 * Math.PI * 22; // circumference of the progress ring (r = 22)

export function BackToTop() {
  const [show, setShow] = useState(false);
  const ring = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const nearEnd = y > max - 420;
      setShow(y > Math.min(window.innerHeight * 0.8, 480) && !nearEnd);
      if (ring.current) ring.current.style.strokeDashoffset = String(RING * (1 - (max > 0 ? y / max : 0)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToTop()}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={cn(
        'group fixed bottom-6 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-noir/80 text-champagne backdrop-blur-md transition-all duration-700 ease-out hover:bg-accent hover:text-noir hover:shadow-[0_14px_36px_-10px_rgba(184,151,90,0.8)] sm:right-8',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-20 opacity-0'
      )}
    >
      {/* progress ring: fills as the page is read */}
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <circle
          ref={ring}
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="#e6cf9c"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={RING}
          strokeDashoffset={RING}
        />
      </svg>
      <Icon name="arrowUp" size={18} className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:animate-bounce" />
    </button>
  );
}
