import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import { useCart } from '../../../context/CartContext';
import { formatPrice, cn } from '../../../utils/helpers';

const METAL_COLORS = {
  Platinum: '#d9d9dc',
  'White Gold': '#e8e6e1',
  'Yellow Gold': '#d4af61',
  'Rose Gold': '#e2a98f',
};

const BADGE_STYLES = {
  Bestseller: 'bg-accent text-white',
  New: 'bg-primary text-white',
};

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted } = useCart();
  const wished = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-soft">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Second photo fades in on hover */}
          <img
            src={product.images[1]}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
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
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-all duration-300 hover:scale-110',
            wished ? 'text-red-600' : 'text-primary hover:text-red-600'
          )}
        >
          <Icon name="heart" size={17} filled={wished} />
        </button>

      </div>

      <div className="px-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-muted">
            <span
              className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: METAL_COLORS[product.metal] }}
            />
            {product.metal}
          </span>
          <span className="flex items-center gap-1 text-[12px] text-muted">
            <Icon name="star" size={12} filled className="text-accent" />
            {product.rating}
            <span className="text-muted/70">({product.reviews})</span>
          </span>
        </div>
        <h3 className="mt-2 text-[21px] leading-snug">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-accent-dark">
            {product.name}
          </Link>
        </h3>
        <span className="mt-1 block font-medium text-primary">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
}
