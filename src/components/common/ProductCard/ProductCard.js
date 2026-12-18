import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import Sparkles from '../../motion/Sparkles';
import { MAX_COMPARE, useCart } from '../../../context/CartContext';
import { METAL_COLORS } from '../../../data/products';
import { formatPrice, cn } from '../../../utils/helpers';

const BADGE_STYLES = {
  Bestseller: 'bg-accent text-white',
  New: 'bg-primary text-white',
};

// The whole site is dark now, so cards default to the dark look
export default function ProductCard({ product, dark = true }) {
  const { toggleWishlist, isWishlisted, toggleCompare, isCompared } = useCart();
  const [compareFull, setCompareFull] = useState(false);
  const [pop, setPop] = useState(0); // counts wishlist adds, to replay the heart animation
  const wished = isWishlisted(product.id);
  const compared = isCompared(product.id);

  const handleCompare = () => {
    if (toggleCompare(product.id)) return;
    setCompareFull(true);
    setTimeout(() => setCompareFull(false), 2200);
  };

  // Dark cards tilt gently toward the pointer, with a soft sheen where the light "hits"
  const tilt = (e) => {
    if (!dark) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <article className="group flex flex-col">
      <div
        onMouseMove={tilt}
        onMouseLeave={untilt}
        className={cn(
          'relative aspect-[4/5] overflow-hidden rounded-2xl',
          dark
            ? 'bg-black ring-1 ring-white/10 transition-[transform,box-shadow] duration-500 ease-out [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover:shadow-[0_30px_60px_-30px_rgba(184,151,90,0.6)] group-hover:ring-accent/40'
            : 'bg-soft'
        )}
      >
        {dark && (
          <span className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,0%),rgba(255,255,255,0.12),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
        {/* Diamond glints twinkle while hovering */}
        {dark && <Sparkles />}
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={cn('h-full w-full transition-transform duration-700 ease-out group-hover:scale-105', dark ? 'object-contain' : 'object-cover')}
          />
          {/* Second photo fades in on hover */}
          <img
            src={product.images[1]}
            alt=""
            loading="lazy"
            className={cn('absolute inset-0 h-full w-full opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100', dark ? 'bg-black object-contain' : 'object-cover')}
          />
        </Link>

        {product.badge && (
          <span
            className={cn(
              'absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]',
              BADGE_STYLES[product.badge] || 'bg-white text-primary'
            )}
          >
            {product.badge}
          </span>
        )}

        <button
          onClick={() => {
            if (!wished) setPop((p) => p + 1);
            toggleWishlist(product.id);
          }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full shadow-sm backdrop-blur transition-all duration-300 hover:scale-110',
            dark ? 'border border-white/15 bg-black/50' : 'bg-white/90',
            wished ? 'text-red-500' : cn(dark ? 'text-white' : 'text-primary', 'hover:text-red-500')
          )}
        >
          {/* Gold-red burst ring + heart pop when added to the wishlist */}
          {pop > 0 && wished && <span key={`b${pop}`} className="heart-burst pointer-events-none absolute inset-0 rounded-full border-2 border-red-400" />}
          <span key={`h${pop}`} className={cn('grid place-items-center', pop > 0 && wished && 'heart-pop')}>
            <Icon name="heart" size={17} filled={wished} />
          </span>
        </button>

        <button
          onClick={handleCompare}
          aria-label={compared ? 'Remove from compare' : 'Add to compare'}
          aria-pressed={compared}
          title={compared ? 'Remove from compare' : 'Add to compare'}
          className={cn(
            'absolute right-3 top-14 grid h-9 w-9 place-items-center rounded-full shadow-sm backdrop-blur transition-all duration-300 hover:scale-110',
            compared
              ? cn(dark ? 'bg-accent text-noir' : 'bg-primary text-accent')
              : dark
                ? 'border border-white/15 bg-black/50 text-white hover:text-accent'
                : 'bg-white/90 text-primary hover:text-accent-dark'
          )}
        >
          <Icon name="compare" size={17} />
        </button>

        {/* Shown briefly when the compare list already holds the maximum */}
        <span
          className={cn(
            'pointer-events-none absolute inset-x-3 bottom-3 rounded-full bg-primary/90 py-2 text-center text-[12px] text-white backdrop-blur transition-all duration-300',
            compareFull ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          )}
        >
          You can compare up to {MAX_COMPARE} pieces
        </span>
      </div>

      <div className="px-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className={cn('flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em]', dark ? 'text-white/50' : 'text-muted')}>
            <span
              className={cn('h-2.5 w-2.5 rounded-full ring-1', dark ? 'ring-white/20' : 'ring-black/10')}
              style={{ background: METAL_COLORS[product.metal] }}
            />
            {product.metal}
          </span>
          <span className={cn('flex items-center gap-1 text-[12px]', dark ? 'text-white/60' : 'text-muted')}>
            <Icon name="star" size={12} filled className="text-accent" />
            {product.rating}
            <span className={dark ? 'text-white/40' : 'text-muted/70'}>({product.reviews})</span>
          </span>
        </div>
        <h3 className={cn('mt-2 text-[21px] leading-snug', dark && 'font-normal text-white')}>
          <Link
            to={`/product/${product.slug}`}
            className={cn('transition-colors', dark ? 'hover:text-champagne' : 'hover:text-accent-dark')}
          >
            {product.name}
          </Link>
        </h3>
        <span className={cn('mt-1 block font-medium', dark ? 'tracking-wide text-accent' : 'text-primary')}>
          {formatPrice(product.price)}
        </span>
      </div>
    </article>
  );
}
