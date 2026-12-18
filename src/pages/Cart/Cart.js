import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import { SITE } from '../../constants/site';
import { useCart } from '../../context/CartContext';
import { METAL_COLORS, PRODUCTS } from '../../data/products';
import { formatPrice } from '../../utils/helpers';

const TRUST = [
  { icon: 'shield', title: 'Secure', text: 'Encrypted checkout' },
  { icon: 'truck', title: 'Insured', text: 'Free over ' + formatPrice(SITE.freeShippingThreshold) },
  { icon: 'refresh', title: '30 Days', text: 'Easy returns' },
];

function QtyStepper({ value, onChange }) {
  const btn =
    'grid h-8 w-8 place-items-center rounded-full text-[17px] leading-none text-white transition-colors hover:bg-noir-50 hover:shadow-sm disabled:cursor-not-allowed disabled:text-white/25 disabled:hover:bg-transparent disabled:hover:shadow-none';
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-noir-100 p-1">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity" className={btn}>
        −
      </button>
      <span className="w-7 text-center text-[14px] font-semibold text-white" aria-live="polite">
        {value}
      </span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity" className={btn}>
        +
      </button>
    </div>
  );
}

function CartItem({ item, onQty, onRemove, onWishlist }) {
  return (
    <li className="group relative flex gap-5 rounded-2xl border border-white/10 bg-noir-50 p-4 transition-all duration-300 hover:border-accent/40 hover:shadow-soft sm:gap-6 sm:p-5">
      <Link to={`/product/${item.slug}`} className="block h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-noir-100 sm:h-36 sm:w-36">
        <img
          src={item.images[0]}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="pr-8">
          <Link to={`/product/${item.slug}`} className="font-heading text-[22px] leading-snug text-white transition-colors hover:text-accent sm:text-[24px]">
            {item.name}
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-noir-100 px-3 py-1 text-white">
              <span className="h-2.5 w-2.5 rounded-full ring-1 ring-white/10" style={{ background: METAL_COLORS[item.metal] }} />
              {item.metal}
            </span>
            {item.size && <span className="rounded-full bg-noir-100 px-3 py-1 text-white">Size {item.size}</span>}
            <span className="text-white/55">SKU {item.sku}</span>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
          <div className="flex items-center gap-4">
            <QtyStepper value={item.qty} onChange={onQty} />
            <button
              onClick={onWishlist}
              className="hidden items-center gap-1.5 text-[13px] text-white/55 transition-colors hover:text-white sm:flex"
            >
              <Icon name="heart" size={14} /> Save for later
            </button>
          </div>
          <div className="text-right">
            {item.qty > 1 && <p className="text-[12px] text-white/55">{formatPrice(item.price)} each</p>}
            <p className="font-heading text-[24px] leading-none text-white">{formatPrice(item.price * item.qty)}</p>
          </div>
        </div>
      </div>

      <button
        onClick={onRemove}
        aria-label={`Remove ${item.name}`}
        className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-white/55 transition-colors hover:bg-red-50 hover:text-red-600"
      >
        <Icon name="close" size={16} />
      </button>
    </li>
  );
}

export default function Cart() {
  const { items, cartCount, cartTotal, updateQty, removeFromCart, clearCart, toggleWishlist, isWishlisted } = useCart();

  const freeShipping = cartTotal >= SITE.freeShippingThreshold;
  const shipping = items.length && !freeShipping ? SITE.shippingFee : 0;
  const remaining = SITE.freeShippingThreshold - cartTotal;
  const progress = Math.min(100, (cartTotal / SITE.freeShippingThreshold) * 100);

  const moveToWishlist = (item) => {
    if (!isWishlisted(item.id)) toggleWishlist(item.id);
    removeFromCart(item.key);
  };

  // Suggestions: popular pieces that are not already in the bag
  const suggestions = [...PRODUCTS]
    .filter((p) => !items.some((i) => i.id === p.id))
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 4);

  return (
    <>
      <section className="border-b border-white/10 bg-noir-100 py-10 lg:py-12">
        <div className="container flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-white/55">
              <Link to="/" className="hover:text-white">Home</Link>
              <Icon name="chevronRight" size={12} />
              <span className="text-white">Shopping Bag</span>
            </nav>
            <h1 className="mt-4 text-[42px] leading-[1.05] md:text-[54px]">
              Shopping <em className="text-accent">Bag</em>
            </h1>
          </div>
          {items.length > 0 && (
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-noir-50 px-4 py-2 text-[13px] text-white shadow-sm md:self-auto">
              <Icon name="bag" size={15} className="text-accent" />
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>
      </section>

      <section className="container py-10 lg:py-14">
        {items.length === 0 ? (
          <div className="rounded-3xl bg-noir-100 px-6 py-16 text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-noir-50 text-accent shadow-sm">
              <Icon name="bag" size={32} />
            </span>
            <p className="mt-6 font-heading text-[32px] text-white">Your bag is empty</p>
            <p className="mx-auto mt-2 max-w-md text-white/55">
              Discover certified diamonds and fine jewelry crafted to be treasured for a lifetime.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
            >
              Start Shopping <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-10">
            {/* Line items */}
            <div>
              <ul className="space-y-4">
                {items.map((item) => (
                  <CartItem
                    key={item.key}
                    item={item}
                    onQty={(qty) => updateQty(item.key, qty)}
                    onRemove={() => removeFromCart(item.key)}
                    onWishlist={() => moveToWishlist(item)}
                  />
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-white hover:text-accent"
                >
                  <Icon name="chevronLeft" size={14} className="transition-transform group-hover:-translate-x-1" />
                  Continue Shopping
                </Link>
                <button onClick={clearCart} className="text-[13px] text-white/55 underline-offset-4 hover:text-red-600 hover:underline">
                  Clear bag
                </button>
              </div>
            </div>

            {/* Summary */}
            <aside className="rounded-3xl border border-white/10 bg-noir-100 p-7 lg:sticky lg:top-[100px] lg:p-8">
              <h2 className="text-[28px]">Order Summary</h2>
              <span className="mt-3 block h-px w-10 bg-accent" />

              <dl className="mt-6 space-y-3.5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-white/55">Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</dt>
                  <dd className="font-medium text-white">{formatPrice(cartTotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/55">Shipping</dt>
                  <dd className={shipping ? 'font-medium text-white' : 'font-medium text-emerald-700'}>
                    {shipping ? formatPrice(shipping) : 'Free'}
                  </dd>
                </div>
                {!freeShipping && (
                  <div className="rounded-xl bg-noir-50 px-4 py-3 text-[12px] text-white/55">
                    Add <span className="font-semibold text-white">{formatPrice(remaining)}</span> more for free insured shipping
                    <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/15">
                      <span className="block h-full rounded-full bg-accent transition-all duration-700" style={{ width: `${progress}%` }} />
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-white/55">Tax</dt>
                  <dd className="text-white/55">Included</dd>
                </div>
                <div className="flex items-end justify-between border-t border-white/10 pt-5">
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white">Total</dt>
                  <dd className="font-heading text-[36px] leading-none text-white">{formatPrice(cartTotal + shipping)}</dd>
                </div>
              </dl>

              <Link
                to="/checkout"
                className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-champagne"
              >
                Proceed to Checkout
                <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <ul className="mt-7 grid grid-cols-3 gap-2 border-t border-white/10 pt-6 text-center">
                {TRUST.map((t) => (
                  <li key={t.icon}>
                    <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-noir-50 text-accent shadow-sm">
                      <Icon name={t.icon} size={17} />
                    </span>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">{t.title}</p>
                    <p className="text-[11px] text-white/55">{t.text}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-[13px] text-white/55">
                <Icon name="phone" size={14} className="text-accent" />
                Need help? <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="font-medium text-white hover:text-accent">{SITE.phone}</a>
              </p>
            </aside>
          </div>
        )}

        {/* Suggestions */}
        <div className="mt-16 lg:mt-20">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Complete The Look
              <span className="h-px w-10 bg-accent" />
            </span>
            <h2 className="mt-3 text-[32px] md:text-[42px]">
              You May Also <em className="text-accent">Like</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-6">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
