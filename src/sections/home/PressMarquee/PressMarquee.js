import Icon from '../../../components/common/Icon/Icon';
import useMarqueeBoost from '../../../components/motion/useMarqueeBoost';
import { cn } from '../../../utils/helpers';

// Where we have been featured. Each name is set as a text wordmark in the spirit of the
// publication's own lettering (no logo files), in one quiet colour so the row reads as a set.
const PRESS = [
  { name: 'Forbes', className: 'font-heading text-[34px] font-semibold tracking-tight md:text-[42px]' },
  { name: 'yahoo!', className: 'font-body text-[30px] font-extrabold lowercase italic tracking-tight md:text-[38px]' },
  { name: 'E! News', className: 'font-body text-[28px] font-black uppercase tracking-tight md:text-[34px]' },
  { name: 'CNBC', className: 'font-body text-[28px] font-bold tracking-[0.12em] md:text-[34px]' },
  { name: 'marie claire', className: 'font-body text-[28px] font-bold lowercase tracking-tight md:text-[34px]' },
  { name: 'ELLE', className: 'font-heading text-[34px] font-light tracking-[0.4em] md:text-[42px]' },
];

// Endless band of the press we have been featured in.
// Two copies of the list scroll by half their width, so the loop is seamless.
export default function PressMarquee() {
  const marqueeRef = useMarqueeBoost(); // runs faster while the page is scrolled
  return (
    <section aria-label="As featured in" className="relative overflow-hidden border-y border-white/10 bg-noir py-7">
      <div ref={marqueeRef} className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            <li className="flex items-center gap-10 px-5">
              <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-wide4 text-accent">As featured in</span>
              <Icon name="diamond" size={16} className="text-accent" />
            </li>
            {PRESS.map((p) => (
              <li key={p.name} className="flex items-center gap-10 px-5">
                <span className={cn('whitespace-nowrap leading-none text-white/55 transition-colors duration-300 hover:text-champagne', p.className)}>
                  {p.name}
                </span>
                <Icon name="diamond" size={16} className="text-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-noir to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-noir to-transparent" />
    </section>
  );
}
