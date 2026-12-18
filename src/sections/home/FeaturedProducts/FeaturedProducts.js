import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../../components/common/ProductCard/ProductCard';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import useInView from '../../../components/motion/useInView';
import { PRODUCTS } from '../../../data/products';
import { cn } from '../../../utils/helpers';

const LIMIT = 4;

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
    <section className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[150px]" />

      <div className="container relative">
        {/* Heading + tabs */}
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal variant="fade" className="flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <Icon name="diamond" size={14} className="text-accent" />
              <span className="text-[11px] font-medium uppercase tracking-wide4 text-accent">Most Loved</span>
            </Reveal>
            <SplitText
              as="h2"
              className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]"
              parts={['Our ', { t: 'Signature', c: 'italic text-gold-shimmer' }, ' Pieces']}
            />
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

        {/* Products: re-animate on tab change */}
        <div ref={gridRef} key={TABS[tab].key} className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {products.map((p, i) => (
            <div key={p.id} className={visible ? 'animate-rise' : 'opacity-0'} style={{ animationDelay: `${i * 120}ms` }}>
              <ProductCard product={p} dark />
            </div>
          ))}
        </div>

        {/* View all */}
        <Reveal variant="up" className="mt-16 flex justify-center">
          <Link to="/shop" className="group/all inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-white">
            <span className="border-b border-white/25 pb-1 transition-colors group-hover/all:border-accent group-hover/all:text-champagne">
              View All Jewelry
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover/all:border-accent group-hover/all:bg-accent group-hover/all:text-noir">
              <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover/all:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
