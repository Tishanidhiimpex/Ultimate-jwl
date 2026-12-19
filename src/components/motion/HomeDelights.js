import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon/Icon';
import useInView from './useInView';
import { cn } from '../../utils/helpers';

// Small touches for the home page: a diamond divider between sections and a floating "Book a visit" pill.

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
/* Floating "Book a visit" pill                                        */
/* ------------------------------------------------------------------ */
// Slides in once you scroll past the hero; hides again near the footer so it never covers it.
export function FloatingBook() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 500;
      setShow(y > window.innerHeight * 0.8 && !nearEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <Link
      to="/book-an-appointment"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={cn(
        'group fixed bottom-6 right-5 z-[60] flex items-center gap-3 overflow-hidden rounded-full bg-accent py-3 pl-4 pr-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-noir shadow-[0_16px_40px_-12px_rgba(184,151,90,0.8)] transition-all duration-700 ease-out hover:bg-champagne sm:right-8',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
      )}
    >
      {/* light sweep on hover */}
      <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-all duration-700 group-hover:left-[150%]" />
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-noir text-champagne">
        <Icon name="calendar" size={15} className="pill-wiggle" />
      </span>
      <span className="relative">Book a Visit</span>
      <span className="relative flex">
        <Icon name="arrowRight" size={14} className="pill-nudge" />
      </span>
    </Link>
  );
}
