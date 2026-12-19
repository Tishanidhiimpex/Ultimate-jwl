import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import Money from '../../components/motion/Money';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import { SITE } from '../../constants/site';
import { useCart } from '../../context/CartContext';
import { METAL_COLORS, PRODUCTS } from '../../data/products';
import { cn, formatPrice } from '../../utils/helpers';

const TRUST = [
  { icon: 'shield', title: 'Secure', text: 'Encrypted checkout' },
  { icon: 'truck', title: 'Insured', text: 'Free over ' + formatPrice(SITE.freeShippingThreshold) },
  { icon: 'refresh', title: '30 Days', text: 'Easy returns' },
];

const REMOVE_MS = 450;

function QtyStepper({ value, onChange }) {
  const btn =
    'grid h-8 w-8 place-items-center rounded-full text-[17px] leading-none text-white transition-all duration-300 hover:bg-accent hover:text-noir active:scale-90 disabled:cursor-not-allowed disabled:text-white/25 disabled:hover:bg-transparent';
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-noir-100 p-1">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity" className={btn}>
        −
      </button>
      {/* key: the number drops in each time it changes */}
      <span key={value} className="w-7 animate-fade-up text-center text-[14px] font-semibold text-white" aria-live="polite">
        {value}
      </span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity" className={btn}>
        +
      </button>
    </div>
  );
}

function CartItem({ item, index, onQty, onRemove, onWishlist }) {
  const [leaving, setLeaving] = useState(false);
  // Slide out and fold away, then really remove
  const leave = (then) => {
    setLeaving(true);
    setTimeout(then, REMOVE_MS);
  };

  return (
    <li
      className={cn('grid transition-all ease-in-out', leaving ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100')}
      style={{ transitionDuration: `${REMOVE_MS}ms` }}
    >
      <div className={cn('min-h-0 transition-transform ease-in-out', leaving && 'translate-x-16')} style={{ transitionDuration: `${REMOVE_MS}ms` }}>
        <div
          onMouseMove={trackSpot}
          className={cn(
            'group relative flex animate-rise gap-5 overflow-hidden rounded-2xl border border-white/10 bg-noir-50 p-4 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_18px_45px_-22px_rgba(184,151,90,0.45)] sm:gap-6 sm:p-5'
          )}
          style={{ animationDelay: `${index * 120}ms` }}
        >
          {/* Gold light that follows the cursor, and a shine that sweeps across on hover */}
          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: spotlight(0.08, 360) }} />
          <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-all duration-1000 ease-out group-hover:left-[130%]" />

          <Link to={`/product/${item.slug}`} className="relative block h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-noir-100 sm:h-36 sm:w-36">
            <img
              src={item.images[0]}
              alt={item.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <Sparkles />
          </Link>

          <div className="relative flex min-w-0 flex-1 flex-col">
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
                  onClick={() => leave(onWishlist)}
                  className="group/save hidden items-center gap-1.5 text-[13px] text-white/55 transition-colors hover:text-champagne sm:flex"
                >
                  <Icon name="heart" size={14} className="transition-transform duration-300 group-hover/save:scale-125" /> Save for later
                </button>
              </div>
              <div className="text-right">
                {item.qty > 1 && <p className="text-[12px] text-white/55">{formatPrice(item.price)} each</p>}
                <Money value={item.price * item.qty} className="font-heading text-[24px] leading-none text-white" />
              </div>
            </div>
          </div>

          <button
            onClick={() => leave(onRemove)}
            aria-label={`Remove ${item.name}`}
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-white/55 transition-all duration-300 hover:rotate-90 hover:bg-red-500/10 hover:text-red-400"
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      </div>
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
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal>
      <section className="relative overflow-hidden border-b border-white/10 bg-noir-100 py-10 lg:py-12">
        <span className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-float rounded-full bg-accent/10 blur-[100px] motion-reduce:animate-none" />
        <div className="container relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="flex animate-fade-down items-center gap-2 text-[13px] text-white/55">
              <Link to="/" className="hover:text-white">Home</Link>
              <Icon name="chevronRight" size={12} />
              <span className="text-white">Shopping Bag</span>
            </nav>
            <SplitText
              as="h1"
              delay={150}
              className="mt-4 text-[42px] leading-[1.05] md:text-[54px]"
              parts={['Shopping ', { t: 'Bag', c: 'italic text-gold-shimmer' }]}
            />
          </div>
          {items.length > 0 && (
            // key: the badge pops whenever the count changes
            <span key={cartCount} className="inline-flex animate-rise items-center gap-2 self-start rounded-full border border-accent/30 bg-noir-50 px-4 py-2 text-[13px] text-white md:self-auto">
              <Icon name="bag" size={15} className="text-accent" />
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>
      </section>

      <section className="container py-10 lg:py-14">
        {items.length === 0 ? (
          <div className="relative animate-rise overflow-hidden rounded-3xl border border-white/10 bg-noir-100 px-6 py-16 text-center">
            <span className="pointer-events-none absolute left-1/2 top-10 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/10 blur-[80px]" />
            <span className="relative mx-auto grid h-20 w-20 animate-float place-items-center rounded-full border border-accent/30 bg-noir-50 text-accent [animation-duration:6s] motion-reduce:animate-none">
              <Icon name="bag" size={32} />
              <Sparkles always spots={[{ x: 15, y: 10, size: 14, delay: 0 }, { x: 90, y: 30, size: 10, delay: 800 }, { x: 70, y: 95, size: 12, delay: 1600 }]} />
            </span>
            <p className="relative mt-6 font-heading text-[32px] text-white">Your bag is empty</p>
            <p className="relative mx-auto mt-2 max-w-md text-white/55">
              Discover certified diamonds and fine jewelry crafted to be treasured for a lifetime.
            </p>
            <Link
              to="/shop"
              className="group relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-champagne"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 group-hover:left-[150%]" />
              <span className="relative">Start Shopping</span>
              <Icon name="arrowRight" size={14} className="relative transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-10">
            {/* Line items */}
            <div>
              <ul className="space-y-4">
                {items.map((item, i) => (
                  <CartItem
                    key={item.key}
                    item={item}
                    index={i}
                    onQty={(qty) => updateQty(item.key, qty)}
                    onRemove={() => removeFromCart(item.key)}
                    onWishlist={() => moveToWishlist(item)}
                  />
                ))}
              </ul>

              <div className="mt-6 flex animate-fade-up flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-white hover:text-accent"
                >
                  <Icon name="chevronLeft" size={14} className="transition-transform group-hover:-translate-x-1" />
                  Continue Shopping
                </Link>
                <button onClick={clearCart} className="text-[13px] text-white/55 underline-offset-4 hover:text-red-400 hover:underline">
                  Clear bag
                </button>
              </div>
            </div>

            {/* Summary: glowing border, totals count up/down, shine on the checkout button */}
            <aside className="glow-border animate-rise rounded-3xl bg-white/10 [animation-delay:200ms] lg:sticky lg:top-[100px]">
              <div onMouseMove={trackSpot} className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-noir-100 p-7 lg:p-8">
                <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.07, 420) }} />
                <h2 className="relative text-[28px]">Order Summary</h2>
                <span className="relative mt-3 block h-px w-10 origin-left animate-line-grow bg-accent" />

                <dl className="relative mt-6 space-y-3.5 text-[14px]">
                  <div className="flex justify-between">
                    <dt className="text-white/55">Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</dt>
                    <dd className="font-medium text-white">
                      <Money value={cartTotal} />
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-white/55">Shipping</dt>
                    <dd className={shipping ? 'font-medium text-white' : 'font-medium text-emerald-400'}>
                      {shipping ? formatPrice(shipping) : 'Free'}
                    </dd>
                  </div>
                  {!freeShipping && (
                    <div className="rounded-xl bg-noir-50 px-4 py-3 text-[12px] text-white/55">
                      Add <span className="font-semibold text-white">{formatPrice(remaining)}</span> more for free insured shipping
                      <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/15">
                        <span className="relative block h-full overflow-hidden rounded-full bg-accent transition-all duration-700" style={{ width: `${progress}%` }}>
                          <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent)] bg-[length:200%_100%]" />
                        </span>
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-white/55">Tax</dt>
                    <dd className="text-white/55">Included</dd>
                  </div>
                  <div className="flex items-end justify-between border-t border-white/10 pt-5">
                    <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white">Total</dt>
                    <dd>
                      <Money value={cartTotal + shipping} className="font-heading text-[36px] leading-none text-gold-shimmer" />
                    </dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="group relative mt-7 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-accent py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir transition-all duration-500 hover:bg-champagne hover:shadow-[0_14px_40px_-12px_rgba(184,151,90,0.8)]"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 group-hover:left-[150%]" />
                  <span className="relative">Proceed to Checkout</span>
                  <Icon name="arrowRight" size={14} className="relative transition-transform group-hover:translate-x-1" />
                </Link>

                <ul className="relative mt-7 grid grid-cols-3 gap-2 border-t border-white/10 pt-6 text-center">
                  {TRUST.map((t, i) => (
                    <li key={t.icon} className="group/t animate-fade-up" style={{ animationDelay: `${500 + i * 120}ms`, animationFillMode: 'both' }}>
                      <span className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-noir-50 text-accent transition-all duration-500 group-hover/t:-translate-y-1 group-hover/t:border-accent/50 group-hover/t:shadow-[0_8px_20px_-8px_rgba(184,151,90,0.7)]">
                        <Icon name={t.icon} size={17} />
                      </span>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">{t.title}</p>
                      <p className="text-[11px] text-white/55">{t.text}</p>
                    </li>
                  ))}
                </ul>

                <p className="relative mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-[13px] text-white/55">
                  <Icon name="phone" size={14} className="text-accent" />
                  Need help? <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="font-medium text-white hover:text-accent">{SITE.phone}</a>
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Suggestions */}
        <div className="mt-16 lg:mt-20">
          <div className="mb-8 text-center">
            <Reveal variant="fade" className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Complete The Look
              <span className="h-px w-10 bg-accent" />
            </Reveal>
            <SplitText as="h2" className="mt-3 text-[32px] md:text-[42px]" parts={['You May Also ', { t: 'Like', c: 'italic text-gold-shimmer' }]} />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-6">
            {suggestions.map((p, i) => (
              <Reveal key={p.id} variant="up" delay={i * 110}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
