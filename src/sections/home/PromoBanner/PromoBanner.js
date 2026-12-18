import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import useInView from '../../../components/motion/useInView';
import useScrollFx from '../../../components/motion/useScrollFx';
import { cn } from '../../../utils/helpers';
import { HOME_PHOTOS } from '../../../data/photos';

const PROMOS = [
  {
    eyebrow: 'Design Your Own',
    title: 'Create a Ring as',
    accent: 'Unique as Your Love',
    text: 'Pick your diamond, choose a setting and make it entirely yours.',
    cta: 'Start Designing',
    to: '/shop/engagement-rings',
    image: HOME_PHOTOS['promo-design'][0],
  },
  {
    eyebrow: 'The Gift Edit',
    title: 'Timeless Gifts for',
    accent: 'Every Occasion',
    text: 'Pieces they will treasure, wrapped and ready to give.',
    cta: 'Shop Gifts',
    to: '/shop/earrings',
    image: HOME_PHOTOS['promo-gifts'][0],
  },
];

function PromoCard({ promo, index, visible }) {
  // Photo glides inside its frame while the page scrolls (parallax)
  const imageRef = useScrollFx((el, rect, vh) => {
    const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
    el.style.transform = `translate3d(0, ${offset * -60}px, 0) scale(1.18)`;
  });
  const delay = `${index * 200}ms`;

  return (
    <Link
      to={promo.to}
      className={cn('curtain group relative flex min-h-[420px] items-end overflow-hidden rounded-2xl bg-black lg:min-h-0', visible && 'is-in')}
      style={{ '--delay': delay }}
    >
      <div ref={imageRef} className="absolute inset-0 will-change-transform" style={{ transform: 'scale(1.18)' }}>
        <img
          src={promo.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

      {/* Thin gold frame drawn on hover */}
      <span className="pointer-events-none absolute inset-4 rounded-xl border border-accent/0 transition-all duration-500 group-hover:inset-3 group-hover:border-accent/70" />

      <div
        className={cn('relative w-full p-7 text-white transition-all duration-1000 ease-out md:p-10', visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}
        style={{ transitionDelay: `${700 + index * 200}ms` }}
      >
        <span className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
          <span className="h-px w-8 bg-accent transition-all duration-500 group-hover:w-14" />
          {promo.eyebrow}
        </span>
        <h3 className="mt-5 max-w-md text-[34px] font-light leading-[1.1] text-white md:text-[44px]">
          {promo.title} <em className="text-gold-shimmer">{promo.accent}</em>
        </h3>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">{promo.text}</p>

        <span className="mt-8 inline-flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.2em]">
          <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-accent group-hover:text-champagne">{promo.cta}</span>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-noir">
            <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function PromoBanner() {
  const [ref, visible] = useInView({ threshold: 0.2 });

  return (
    <section className="py-20 lg:py-28">
      <div ref={ref} className="container grid gap-5 md:grid-cols-2 lg:h-[560px] lg:gap-6">
        {PROMOS.map((promo, i) => (
          <PromoCard key={promo.title} promo={promo} index={i} visible={visible} />
        ))}
      </div>
    </section>
  );
}
