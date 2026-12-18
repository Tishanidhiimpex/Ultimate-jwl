import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../../components/common/ProductCard/ProductCard';
import Icon from '../../../components/common/Icon/Icon';
import { PRODUCTS } from '../../../data/products';
import { cn } from '../../../utils/helpers';

const LIMIT = 4;

// Each tab picks products automatically from the data, so new products appear without code changes
const TABS = [
  { key: 'best', label: 'Bestsellers', pick: () => [...PRODUCTS].sort((a, b) => b.reviews - a.reviews) },
  { key: 'new', label: 'New Arrivals', pick: () => [...PRODUCTS].sort((a, b) => (b.badge === 'New') - (a.badge === 'New') || b.id - a.id) },
];

const reveal = (visible) =>
  cn('transition-all duration-700 ease-out', visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0');

export default function FeaturedProducts() {
  const sectionRef = useRef(null);
  const tabRefs = useRef([]);
  const [visible, setVisible] = useState(false);
  const [tab, setTab] = useState(0);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  const products = TABS[tab].pick().slice(0, LIMIT);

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

  // Move the navy pill under the active tab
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
    <section ref={sectionRef} className="py-14 lg:py-20">
      <div className="container">
        {/* Heading + tabs */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className={cn('flex items-center gap-3', reveal(visible))}>
              <span className="h-px w-10 bg-accent" />
              <Icon name="diamond" size={14} className="text-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-wide4 text-accent-dark">Most Loved</span>
            </span>
            <h2
              className={cn('mt-4 text-[clamp(34px,4vw,50px)] font-medium leading-[1.1]', reveal(visible))}
              style={{ transitionDelay: '100ms' }}
            >
              Our <span className="italic text-accent-dark">Signature</span> Pieces
            </h2>
            <p
              className={cn('mt-4 max-w-md text-[15px] text-ink/65', reveal(visible))}
              style={{ transitionDelay: '200ms' }}
            >
              Customer favourites and the newest additions to our collection, handpicked for you.
            </p>
          </div>

          {/* Tabs with sliding pill */}
          <div
            role="tablist"
            className={cn('relative inline-flex self-start rounded-full border border-primary/10 bg-soft p-1.5 lg:self-auto', reveal(visible))}
            style={{ transitionDelay: '300ms' }}
          >
            <span
              className="absolute inset-y-1.5 rounded-full bg-primary shadow-md transition-all duration-500 ease-out"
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
                  'relative z-10 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 sm:px-6',
                  tab === i ? 'text-white' : 'text-primary/70 hover:text-primary'
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products: re-animate on tab change */}
        <div key={TABS[tab].key} className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {products.map((p, i) => (
            <div
              key={p.id}
              className={visible ? 'animate-fade-up-slow' : 'opacity-0'}
              style={{ animationDelay: `${i * 90}ms`, animationFillMode: 'both' }}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/shop"
            className="group/all inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-primary"
          >
            <span className="border-b border-primary/30 pb-1 transition-colors group-hover/all:border-accent group-hover/all:text-accent-dark">
              View All Jewelry
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-primary/20 transition-all duration-300 group-hover/all:border-accent group-hover/all:bg-accent group-hover/all:text-white">
              <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover/all:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
