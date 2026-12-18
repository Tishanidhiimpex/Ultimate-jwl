import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import NotFound from '../NotFound/NotFound';
import { SITE } from '../../constants/site';
import { METAL_COLORS, RING_SIZES, getProductBySlug, getProductsByCategory, needsSize } from '../../data/products';
import { getCategory, getRingStyle } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { formatPrice, cn } from '../../utils/helpers';

const BADGE_STYLES = {
  Bestseller: 'bg-accent text-white',
  New: 'bg-primary text-white',
};

const TRUST = [
  { icon: 'truck', title: 'Free Shipping', text: 'Fully insured' },
  { icon: 'refresh', title: '30-Day Returns', text: 'No questions asked' },
  { icon: 'shield', title: 'Lifetime Warranty', text: 'Free care & repairs' },
];

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-line">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left font-heading text-[19px] text-primary"
      >
        {title}
        <span className={cn('grid h-7 w-7 place-items-center rounded-full bg-soft transition-transform duration-300', open && 'rotate-180')}>
          <Icon name="chevronDown" size={16} />
        </span>
      </button>
      {open && <div className="animate-fade-up pb-6">{children}</div>}
    </div>
  );
}

function QtyStepper({ value, onChange }) {
  const btn =
    'grid h-full w-9 place-items-center text-[17px] text-primary transition-colors hover:text-accent-dark disabled:cursor-not-allowed disabled:text-primary/25';
  return (
    <div className="flex h-11 items-center rounded-full border border-line">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity" className={btn}>
        −
      </button>
      <span className="w-6 text-center text-[14px] font-semibold text-primary" aria-live="polite">
        {value}
      </span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity" className={btn}>
        +
      </button>
    </div>
  );
}

/* Main photo: zooms toward the cursor on hover */
function Gallery({ product, active, onChange }) {
  const [origin, setOrigin] = useState('50% 50%');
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
      <div className="group relative aspect-square overflow-hidden rounded-3xl bg-soft" onMouseMove={handleMove}>
        <img
          key={active}
          src={product.images[active]}
          alt={`${product.name} – view ${active + 1}`}
          style={{ transformOrigin: origin }}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-150"
        />
        {product.badge && (
          <span
            className={cn(
              'absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]',
              BADGE_STYLES[product.badge] || 'bg-white text-primary'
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
              'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-primary opacity-0 shadow-soft backdrop-blur transition-all hover:bg-primary hover:text-white group-hover:opacity-100',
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
              className={cn('h-1.5 rounded-full transition-all duration-300', i === active ? 'w-6 bg-primary' : 'w-1.5 bg-primary/30')}
            />
          ))}
        </div>
      </div>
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

  // Reset gallery/options when navigating to another product
  useEffect(() => {
    setActiveImage(0);
    setSize(null);
    setSizeError(false);
    setQty(1);
    setAdded(false);
    setCompareFull(false);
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

  const handleAdd = () => {
    if (isRing && !size) {
      setSizeError(true);
      return;
    }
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
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-6 text-[13px] text-muted">
          <Link to="/" className="hover:text-primary">Home</Link>
          <Icon name="chevronRight" size={12} />
          <Link to={`/shop/${product.category}`} className="hover:text-primary">{category?.name}</Link>
          <Icon name="chevronRight" size={12} />
          <span className="text-primary">{product.name}</span>
        </nav>

        <div className="grid gap-10 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-20">
          <Gallery product={product} active={activeImage} onChange={setActiveImage} />

          {/* Product info */}
          <div>
            <Link
              to={style ? `/ring-styles/${style.slug}` : `/shop/${product.category}`}
              className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-accent-dark hover:text-primary"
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
                <span className="font-medium text-primary">{product.rating}</span>
                <span className="text-muted">({product.reviews} reviews)</span>
              </span>
              <span className="h-4 w-px bg-line" />
              <span className="text-muted">SKU {product.sku}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="font-heading text-[30px] leading-none text-primary">{formatPrice(product.price)}</p>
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

            <p className="mt-4 text-[14px] leading-relaxed text-muted">{product.description}</p>

            {/* Highlights */}
            <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label} className="rounded-lg bg-soft px-3 py-2">
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">{h.label}</dt>
                  <dd className="mt-0.5 flex items-start gap-1.5 text-[13px] font-medium leading-snug text-primary">
                    {h.swatch && <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: h.swatch }} />}
                    <span>{h.value}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* Ring size */}
            {isRing && (
              <div className="mt-6">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                    Ring Size{size && <span className="ml-2 font-normal normal-case tracking-normal text-muted">— {size}</span>}
                  </span>
                  <Link to="/contact" className="text-[12px] text-accent-dark underline-offset-4 hover:underline">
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
                        size === s ? 'border-primary bg-primary text-white' : 'border-line text-primary hover:border-primary'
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
                  added ? 'bg-emerald-700' : 'bg-primary hover:bg-accent-dark'
                )}
              >
                <Icon name={added ? 'check' : 'bag'} size={16} strokeWidth={added ? '2' : '1.5'} />
                {added ? 'Added to Bag' : 'Add to Bag'}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                className={cn(
                  'grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors',
                  wished ? 'border-red-200 bg-red-50 text-red-600' : 'border-line text-primary hover:border-primary'
                )}
              >
                <Icon name="heart" size={17} filled={wished} />
              </button>
            </div>
            {added && (
              <p className="mt-3 animate-fade-up text-[13px] text-muted">
                {qty} × {product.name}
                {isRing && size && ` (size ${size})`} added.{' '}
                <Link to="/cart" className="font-medium text-accent-dark underline-offset-4 hover:underline">
                  View bag →
                </Link>
              </p>
            )}

            <Link
              to="/contact"
              className="mt-2.5 flex h-11 items-center justify-center gap-2 rounded-full border border-primary text-[12px] font-semibold uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <Icon name="calendar" size={16} />
              Book an Appointment
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-primary">
              <button onClick={handleCompare} className={cn('flex items-center gap-2 hover:text-accent-dark', compared && 'text-accent-dark')}>
                <Icon name="compare" size={16} />
                {compareFull ? 'Compare list is full (max 4)' : compared ? 'Added to compare' : 'Compare'}
              </button>
              <button onClick={handleShare} className="flex items-center gap-2 hover:text-accent-dark">
                <Icon name="share" size={16} />
                {copied ? 'Link copied' : 'Share'}
              </button>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-accent-dark">
                <Icon name="phone" size={16} />
                Ask an expert
              </a>
            </div>

            {/* Trust */}
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {TRUST.map((t) => (
                <li key={t.title} className="rounded-lg border border-line p-2.5 text-center">
                  <Icon name={t.icon} size={17} className="mx-auto text-accent-dark" />
                  <p className="mt-1.5 text-[11px] font-semibold text-primary">{t.title}</p>
                  <p className="text-[11px] text-muted">{t.text}</p>
                </li>
              ))}
            </ul>

            {/* Details */}
            <div className="mt-6 border-t border-line">
              <Accordion title="Specifications" defaultOpen>
                <dl className="overflow-hidden rounded-lg border border-line text-[13px]">
                  {specs.map(([term, value], i) => (
                    <div key={term} className={cn('flex justify-between gap-4 px-3.5 py-2.5', i % 2 === 0 && 'bg-soft/60')}>
                      <dt className="text-muted">{term}</dt>
                      <dd className="text-right font-medium text-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p className="text-[14px] leading-relaxed text-muted">
                  Complimentary, fully insured shipping on orders over {formatPrice(SITE.freeShippingThreshold)}. In-stock pieces
                  ship within 2 business days; made-to-order pieces within 2–3 weeks. Returns and exchanges are accepted
                  within 30 days in original condition.
                </p>
              </Accordion>
              <Accordion title="Care & Warranty">
                <p className="text-[14px] leading-relaxed text-muted">
                  Every piece includes a lifetime warranty with complimentary cleaning, prong checks and polishing. Store
                  each piece separately and avoid contact with harsh chemicals.
                </p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-soft py-14 lg:py-20">
          <div className="container">
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent-dark">
                <span className="h-px w-10 bg-accent" />
                More {category?.name}
                <span className="h-px w-10 bg-accent" />
              </span>
              <h2 className="mt-3 text-[34px] md:text-[44px]">
                You May Also <em className="text-accent-dark">Like</em>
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
    </>
  );
}
