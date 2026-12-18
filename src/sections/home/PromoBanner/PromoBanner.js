import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import { cn, jewelryImage } from '../../../utils/helpers';

const PROMOS = [
  {
    eyebrow: 'Design Your Own',
    title: 'Create a Ring as',
    accent: 'Unique as Your Love',
    text: 'Pick your diamond, choose a setting and make it entirely yours.',
    cta: 'Start Designing',
    to: '/shop/engagement-rings',
    image: jewelryImage('1598560917807-1bae44bd2be8', 900, 800),
  },
  {
    eyebrow: 'The Gift Edit',
    title: 'Timeless Gifts for',
    accent: 'Every Occasion',
    text: 'Pieces they will treasure, wrapped and ready to give.',
    cta: 'Shop Gifts',
    to: '/shop/earrings',
    image: jewelryImage('1515562141207-7a88fb7ce338', 800, 800),
  },
];

export default function PromoBanner() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-14 lg:py-20">
      <div ref={ref} className="container grid gap-5 md:grid-cols-2 lg:h-[460px] lg:gap-6">
        {PROMOS.map((promo, i) => (
          <Link
            key={promo.title}
            to={promo.to}
            className={cn(
              'group relative flex min-h-[360px] items-end overflow-hidden rounded-2xl bg-primary transition-opacity duration-1000 ease-out lg:min-h-0',

              visible ? 'opacity-100' : 'opacity-0'
            )}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            {/* Photo: settles in on reveal, slow zoom on hover */}
            <div
              className={cn(
                'absolute inset-0 transition-transform duration-[1400ms] ease-out',
                visible ? 'scale-100' : 'scale-110'
              )}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <img
                src={promo.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />

            {/* Thin gold frame drawn on hover */}
            <span className="pointer-events-none absolute inset-4 rounded-xl border border-accent/0 transition-all duration-500 group-hover:inset-3 group-hover:border-accent/70" />

            <div className="relative w-full p-7 text-white md:p-10">
              <span className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-8 bg-accent transition-all duration-500 group-hover:w-14" />
                {promo.eyebrow}
              </span>
              <h3 className="mt-4 max-w-md text-[32px] leading-[1.15] text-white md:text-[40px]">
                {promo.title} <em className="text-accent">{promo.accent}</em>
              </h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/75">{promo.text}</p>

              <span className="mt-7 inline-flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.2em]">
                <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-accent">{promo.cta}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                  <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
