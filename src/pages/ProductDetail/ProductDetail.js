import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import TryOn, { tryOnButtonClass } from '../../components/common/TryOn/TryOn';
import NotFound from '../NotFound/NotFound';
import { SITE } from '../../constants/site';
import { METAL_COLORS, RING_SIZES, getProductBySlug, getProductsByCategory, needsSize } from '../../data/products';
import { getCategory, getRingStyle } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { flyTo } from '../../components/motion/FlyTo';
import { formatPrice, cn } from '../../utils/helpers';

const BADGE_STYLES = {
  Bestseller: 'bg-accent text-noir',
  New: 'bg-accent text-noir',
};

const TRUST = [
  { icon: 'truck', title: 'Free Shipping', text: 'Fully insured' },
  { icon: 'refresh', title: '30-Day Returns', text: 'No questions asked' },
  { icon: 'shield', title: 'Lifetime Warranty', text: 'Free care & repairs' },
];

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left font-heading text-[19px] text-white"
      >
        {title}
        <span className={cn('grid h-7 w-7 place-items-center rounded-full bg-noir-100 transition-transform duration-300', open && 'rotate-180')}>
          <Icon name="chevronDown" size={16} />
        </span>
      </button>
      {open && <div className="animate-fade-up pb-6">{children}</div>}
    </div>
  );
}

function QtyStepper({ value, onChange }) {
  const btn =
    'grid h-full w-9 place-items-center text-[17px] text-white transition-colors hover:text-accent disabled:cursor-not-allowed disabled:text-white/25';
  return (
    <div className="flex h-11 items-center rounded-full border border-white/10">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity" className={btn}>
        −
      </button>
      <span className="w-6 text-center text-[14px] font-semibold text-white" aria-live="polite">
        {value}
      </span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity" className={btn}>
        +
      </button>
    </div>
  );
}

/* Full-screen photo viewer: the whole photo, arrows, thumbnails; Escape, arrow keys and swipes work */
function Lightbox({ product, active, onChange, onClose }) {
  const dialog = useRef(null);
  const swipe = useRef(null);
  const total = product.images.length;
  const show = (i) => onChange((i + total) % total);

  useEffect(() => {
    const d = dialog.current;
    const opener = document.activeElement;
    d.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      d.close();
      document.body.style.overflow = '';
      opener?.focus?.();
    };
  }, []);

  const arrow = (dir) => (
    <button
      type="button"
      onClick={() => show(active + dir)}
      aria-label={dir < 0 ? 'Previous image' : 'Next image'}
      className={cn(
        'absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition-colors hover:border-accent hover:bg-accent hover:text-noir',
        dir < 0 ? 'left-3 md:left-8' : 'right-3 md:right-8'
      )}
    >
      <Icon name={dir < 0 ? 'chevronLeft' : 'chevronRight'} size={22} />
    </button>
  );

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-label={`${product.name} photos`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') show(active - 1);
        if (e.key === 'ArrowRight') show(active + 1);
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/75 p-0 text-white backdrop-blur-[2px] backdrop:bg-transparent"
    >
      <div className="flex h-full animate-fade-up flex-col">
        {/* Top bar: counter and close */}
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <span className="text-[12px] uppercase tracking-[0.2em] text-white/60">
            <span className="text-champagne">{active + 1}</span> / {total}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-champagne"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {/* The photo, whole */}
        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24"
          onClick={(e) => e.target === e.currentTarget && onClose()}
          onPointerDown={(e) => (swipe.current = e.clientX)}
          onPointerUp={(e) => {
            const dx = e.clientX - (swipe.current ?? e.clientX);
            if (Math.abs(dx) > 50) show(active + (dx < 0 ? 1 : -1));
            swipe.current = null;
          }}
        >
          {/* the photo in a square panel; the page stays dimly visible around it */}
          <div className="aspect-square max-h-full w-[min(760px,100%)] overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)] ring-1 ring-white/10">
            <img key={active} src={product.images[active]} alt={`${product.name} – view ${active + 1}`} draggable={false} className="h-full w-full animate-fade-up select-none object-contain" />
          </div>
          {total > 1 && arrow(-1)}
          {total > 1 && arrow(1)}
        </div>

        {/* Thumbnails */}
        {total > 1 && (
          <div className="no-scrollbar flex justify-center gap-3 overflow-x-auto px-5 pb-6 pt-4">
            {product.images.map((img, i) => (
              <button
                key={`${img}-lb-${i}`}
                type="button"
                onClick={() => onChange(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  'h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all md:h-20 md:w-20',
                  i === active ? 'border-accent' : 'border-white/15 opacity-70 hover:opacity-100'
                )}
              >
                <img src={img} alt="" className="h-full w-full bg-black object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}

/* Main photo: zooms toward the cursor on hover; a click opens it full screen */
function Gallery({ product, active, onChange }) {
  const [origin, setOrigin] = useState('50% 50%');
  const [open, setOpen] = useState(false);
  const total = product.images.length;
  const show = (i) => onChange((i + total) % total);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <div className="flex flex-col-reverse gap-4 lg:sticky lg:top-[100px] lg:self-start">
      {/* Thumbnails: a row under the main photo */}
      <div className="grid grid-cols-4 gap-3">
        {product.images.map((img, i) => (
          <button
            key={`${img}-${i}`}
            onClick={() => onChange(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              'aspect-square overflow-hidden rounded-xl border-2 transition-all',
              i === active ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
            )}
          >
            <img src={img} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="group relative aspect-square overflow-hidden rounded-3xl bg-noir-100" onMouseMove={handleMove}>
        <button type="button" onClick={() => setOpen(true)} aria-label="Open photo full screen" className="block h-full w-full cursor-zoom-in">
          <img
            key={active}
            src={product.images[active]}
            alt={`${product.name} – view ${active + 1}`}
            style={{ transformOrigin: origin }}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-150"
          />
        </button>
        <span className="pointer-events-none absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          <Icon name="expand" size={17} />
        </span>
        {product.badge && (
          <span
            className={cn(
              'absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]',
              BADGE_STYLES[product.badge] || 'bg-noir-50 text-white'
            )}
          >
            {product.badge}
          </span>
        )}
        {['chevronLeft', 'chevronRight'].map((dir) => (
          <button
            key={dir}
            onClick={() => show(active + (dir === 'chevronLeft' ? -1 : 1))}
            aria-label={dir === 'chevronLeft' ? 'Previous image' : 'Next image'}
            className={cn(
              'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white opacity-0 shadow-deep backdrop-blur transition-all hover:bg-accent hover:text-noir group-hover:opacity-100',
              dir === 'chevronLeft' ? 'left-4' : 'right-4'
            )}
          >
            <Icon name={dir} size={20} />
          </button>
        ))}
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-1.5">
          {product.images.map((img, i) => (
            <span
              key={`${img}-dot-${i}`}
              className={cn('h-1.5 rounded-full transition-all duration-300', i === active ? 'w-6 bg-accent' : 'w-1.5 bg-white/20')}
            />
          ))}
        </div>
      </div>
      {open && <Lightbox product={product} active={active} onChange={onChange} onClose={() => setOpen(false)} />}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [compareFull, setCompareFull] = useState(false);
  const [copied, setCopied] = useState(false);
  const [trying, setTrying] = useState(false);

  // Reset gallery/options when navigating to another product
  useEffect(() => {
    setActiveImage(0);
    setSize(null);
    setSizeError(false);
    setQty(1);
    setAdded(false);
    setCompareFull(false);
    setTrying(false);
  }, [slug]);

  if (!product) return <NotFound />;

  const category = getCategory(product.category);
  const style = getRingStyle(product.style);
  const isRing = needsSize(product);
  const wished = isWishlisted(product.id);
  const compared = isCompared(product.id);
  const inStock = product.availability === 'In Stock';
  const hasDiamond = product.carat > 0;
  const related = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);

  const highlights = [
    { label: 'Metal', value: product.metal, swatch: METAL_COLORS[product.metal] },
    hasDiamond && { label: 'Carat', value: `${product.carat.toFixed(2)} ct` },
    hasDiamond && { label: 'Shape', value: product.shape },
    hasDiamond ? { label: 'Certificate', value: product.certificate } : { label: 'Setting', value: product.setting },
  ].filter(Boolean);

  const specs = [
    ['SKU', product.sku],
    ['Category', category?.name],
    style && ['Ring Style', style.name],
    ['Metal', product.metal],
    ['Setting Type', product.setting],
    hasDiamond && ['Diamond Shape', product.shape],
    hasDiamond && ['Total Carat Weight', `${product.carat.toFixed(2)} ct`],
    hasDiamond && ['Clarity / Color', `${product.clarity} / ${product.color}`],
    hasDiamond && ['Certificate', product.certificate],
    isRing && ['Available Sizes', `${RING_SIZES[0]} – ${RING_SIZES[RING_SIZES.length - 1]}`],
    ['Availability', product.availability],
  ].filter(Boolean);

  const handleAdd = (e) => {
    if (isRing && !size) {
      setSizeError(true);
      return;
    }
    flyTo(e.currentTarget, 'cart', 'diamond');
    addToCart(product, qty, isRing ? { size } : {});
    setAdded(true);
    setTimeout(() => setAdded(false), 3500);
  };

  const handleCompare = () => {
    const ok = toggleCompare(product.id);
    setCompareFull(!ok);
    if (!ok) setTimeout(() => setCompareFull(false), 2500);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: product.name, url }).catch(() => {});
      return;
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-6 text-[13px] text-white/55">
          <Link to="/" className="hover:text-white">Home</Link>
          <Icon name="chevronRight" size={12} />
          <Link to={`/shop/${product.category}`} className="hover:text-white">{category?.name}</Link>
          <Icon name="chevronRight" size={12} />
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid gap-10 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-20">
          <Gallery product={product} active={activeImage} onChange={setActiveImage} />

          {/* Product info */}
          <div>
            <Link
              to={style ? `/ring-styles/${style.slug}` : `/shop/${product.category}`}
              className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-accent hover:text-white"
            >
              <span className="h-px w-8 bg-accent" />
              {style ? `${style.name} ${category?.name}` : category?.name}
            </Link>

            <h1 className="mt-2 text-[30px] leading-[1.1] md:text-[36px]">{product.name}</h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]">
              <span className="flex items-center gap-1.5">
                <span className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" size={14} filled={i < Math.round(product.rating)} />
                  ))}
                </span>
                <span className="font-medium text-white">{product.rating}</span>
                <span className="text-white/55">({product.reviews} reviews)</span>
              </span>
              <span className="h-4 w-px bg-white/15" />
              <span className="text-white/55">SKU {product.sku}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="font-heading text-[30px] leading-none text-white">{formatPrice(product.price)}</p>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium',
                  inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                )}
              >
                <span className={cn('h-1.5 w-1.5 rounded-full', inStock ? 'bg-emerald-500' : 'bg-amber-500')} />
                {inStock ? 'In stock · ships in 2 days' : 'Made to order · 2–3 weeks'}
              </span>
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-white/55">{product.description}</p>

            {/* Highlights */}
            <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label} className="rounded-lg bg-noir-100 px-3 py-2">
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-white/55">{h.label}</dt>
                  <dd className="mt-0.5 flex items-start gap-1.5 text-[13px] font-medium leading-snug text-white">
                    {h.swatch && <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full ring-1 ring-white/10" style={{ background: h.swatch }} />}
                    <span>{h.value}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* Ring size */}
            {isRing && (
              <div className="mt-6">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    Ring Size{size && <span className="ml-2 font-normal normal-case tracking-normal text-white/55">— {size}</span>}
                  </span>
                  <Link to="/contact" className="text-[12px] text-accent underline-offset-4 hover:underline">
                    Size Guide
                  </Link>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {RING_SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setSize(s);
                        setSizeError(false);
                      }}
                      aria-pressed={size === s}
                      className={cn(
                        'rounded-md border py-1.5 text-[12px] transition-colors',
                        size === s ? 'border-accent bg-accent text-noir' : 'border-white/10 text-white hover:border-white/40'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {sizeError && <p className="mt-2 text-[13px] text-red-600">Please choose a ring size.</p>}
              </div>
            )}

            {/* Actions */}
            <div className="mt-6 flex gap-2.5">
              <QtyStepper value={qty} onChange={(v) => setQty(Math.max(1, v))} />
              <button
                onClick={handleAdd}
                className={cn(
                  'flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors',
                  added ? 'bg-emerald-700' : 'bg-accent hover:bg-champagne'
                )}
              >
                <Icon name={added ? 'check' : 'bag'} size={16} strokeWidth={added ? '2' : '1.5'} />
                {added ? 'Added to Bag' : 'Add to Bag'}
              </button>
              <button
                onClick={(e) => {
                  if (!wished) flyTo(e.currentTarget, 'wishlist', 'heart');
                  toggleWishlist(product.id);
                }}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                className={cn(
                  'grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors',
                  wished ? 'border-red-200 bg-red-50 text-red-600' : 'border-white/10 text-white hover:border-white/40'
                )}
              >
                <Icon name="heart" size={17} filled={wished} />
              </button>
            </div>
            {added && (
              <p className="mt-3 animate-fade-up text-[13px] text-white/55">
                {qty} × {product.name}
                {isRing && size && ` (size ${size})`} added.{' '}
                <Link to="/cart" className="font-medium text-accent underline-offset-4 hover:underline">
                  View bag →
                </Link>
              </p>
            )}

            {/* Try On (rings, opens a "coming soon" note for now) and Book an Appointment, side by side */}
            <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
              {isRing && (
                <button type="button" onClick={() => setTrying(true)} className={tryOnButtonClass}>
                  {/* shine that sweeps across on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[420%]"
                  />
                  <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/40 transition-colors duration-300 group-hover:bg-accent group-hover:text-noir">
                    <Icon name="eye" size={15} strokeWidth="1.7" />
                  </span>
                  <span className="relative">Try On</span>
                  <span className="relative rounded-full border border-accent/40 px-2 py-0.5 text-[9px] font-medium tracking-[0.2em] text-accent">Soon</span>
                </button>
              )}

              <Link
                to="/book-an-appointment"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-accent hover:bg-accent hover:text-noir"
              >
                <Icon name="calendar" size={16} />
                Book an Appointment
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white">
              <button onClick={handleCompare} className={cn('flex items-center gap-2 hover:text-accent', compared && 'text-accent')}>
                <Icon name="compare" size={16} />
                {compareFull ? 'Compare list is full (max 4)' : compared ? 'Added to compare' : 'Compare'}
              </button>
              <button onClick={handleShare} className="flex items-center gap-2 hover:text-accent">
                <Icon name="share" size={16} />
                {copied ? 'Link copied' : 'Share'}
              </button>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-accent">
                <Icon name="phone" size={16} />
                Ask an expert
              </a>
            </div>

            {/* Trust */}
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {TRUST.map((t) => (
                <li key={t.title} className="rounded-lg border border-white/10 p-2.5 text-center">
                  <Icon name={t.icon} size={17} className="mx-auto text-accent" />
                  <p className="mt-1.5 text-[11px] font-semibold text-white">{t.title}</p>
                  <p className="text-[11px] text-white/55">{t.text}</p>
                </li>
              ))}
            </ul>

            {/* Details */}
            <div className="mt-6 border-t border-white/10">
              <Accordion title="Specifications" defaultOpen>
                <dl className="overflow-hidden rounded-lg border border-white/10 text-[13px]">
                  {specs.map(([term, value], i) => (
                    <div key={term} className={cn('flex justify-between gap-4 px-3.5 py-2.5', i % 2 === 0 && 'bg-noir-100/60')}>
                      <dt className="text-white/55">{term}</dt>
                      <dd className="text-right font-medium text-white">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p className="text-[14px] leading-relaxed text-white/55">
                  Complimentary, fully insured shipping on orders over {formatPrice(SITE.freeShippingThreshold)}. In-stock pieces
                  ship within 2 business days; made-to-order pieces within 2–3 weeks. Returns and exchanges are accepted
                  within 30 days in original condition.
                </p>
              </Accordion>
              <Accordion title="Care & Warranty">
                <p className="text-[14px] leading-relaxed text-white/55">
                  Every piece includes a lifetime warranty with complimentary cleaning, prong checks and polishing. Store
                  each piece separately and avoid contact with harsh chemicals.
                </p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-noir-100 py-14 lg:py-20">
          <div className="container">
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-10 bg-accent" />
                More {category?.name}
                <span className="h-px w-10 bg-accent" />
              </span>
              <h2 className="mt-3 text-[34px] md:text-[44px]">
                You May Also <em className="text-accent">Like</em>
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      {trying && <TryOn product={product} onClose={() => setTrying(false)} />}
    </>
  );
}
