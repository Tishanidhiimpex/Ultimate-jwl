import Icon from '../../../components/common/Icon/Icon';
import useMarqueeBoost from '../../../components/motion/useMarqueeBoost';
import { cn } from '../../../utils/helpers';

const ITEMS = ['Certified Diamonds', 'Lifetime Warranty', 'Free Insured Shipping', '30-Day Returns', 'Conflict-Free Promise'];

// Endless band of our promises. Two copies of the list scroll by half their width, so the loop is seamless.
export default function PromiseMarquee() {
  const marqueeRef = useMarqueeBoost(); // runs faster while the page is scrolled
  return (
    <section aria-label="Our promises" className="relative overflow-hidden border-y border-white/10 bg-noir py-7">
      <div ref={marqueeRef} className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {ITEMS.map((item, i) => (
              <li key={item} className="flex items-center gap-10 px-5">
                <span
                  className={cn(
                    'whitespace-nowrap font-heading text-[30px] leading-none md:text-[40px]',
                    i % 2 ? 'text-outline-gold' : 'italic text-white/85'
                  )}
                >
                  {item}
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
