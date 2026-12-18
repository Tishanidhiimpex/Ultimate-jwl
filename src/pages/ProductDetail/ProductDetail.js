import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button/Button';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import NotFound from '../NotFound/NotFound';
import { RING_SIZES, getProductBySlug, getProductsByCategory, needsSize } from '../../data/products';
import { getCategory } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { formatPrice, cn } from '../../utils/helpers';

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-line">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left font-heading text-xl text-primary"
      >
        {title}
        <Icon name="chevronDown" size={18} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="pb-5">{children}</div>}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(RING_SIZES[0]);
  const [added, setAdded] = useState(false);
  const [compareFull, setCompareFull] = useState(false);
  const [copied, setCopied] = useState(false);
  const [search, setSearch] = useState('');

  // Reset gallery/options when navigating to another product
  useEffect(() => {
    setActiveImage(0);
    setSize(RING_SIZES[0]);
    setCompareFull(false);
  }, [slug]);

  if (!product) return <NotFound />;

  const category = getCategory(product.category);
  const isRing = needsSize(product);
  const wished = isWishlisted(product.id);
  const total = product.images.length;
  const related = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);

  const specs = [
    isRing && ['Size', RING_SIZES.join(', ')],
    ['Availability', product.availability],
    ['Metal', product.metal],
    product.carat > 0 && ['Diamond Shape', product.shape],
    product.carat > 0 && ['Total Carat Weight', `${product.carat.toFixed(2)} ct`],
    product.carat > 0 && ['Clarity / Color', `${product.clarity} / ${product.color}`],
    product.carat > 0 && ['Certificate', product.certificate],
    ['SKU', product.sku],
  ].filter(Boolean);

  const showImage = (index) => setActiveImage((index + total) % total);

  const handleAdd = () => {
    addToCart(product, 1, isRing ? { size } : {});
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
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

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(search.trim() ? `/shop?q=${encodeURIComponent(search.trim())}` : '/shop');
  };

  return (
    <>
      <div className="container">
        {/* Breadcrumb + search */}
        <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
            <Link to="/shop" className="hover:text-accent">All Products</Link> /{' '}
            <Link to={`/shop/${product.category}`} className="hover:text-accent">{category?.name}</Link> /{' '}
            <span className="text-primary">{product.name}</span>
          </nav>
          <form onSubmit={handleSearch} role="search" className="flex w-full items-center border border-line md:max-w-sm">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              aria-label="Search products"
              className="w-full bg-transparent px-4 py-2.5 text-sm outline-none"
            />
            <button type="submit" aria-label="Search" className="px-3 text-primary hover:text-accent">
              <Icon name="search" size={18} />
            </button>
          </form>
        </div>

        <div className="grid gap-10 pb-[88px] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Gallery */}
          <div className="self-start lg:sticky lg:top-40">
            <div className="group relative aspect-square overflow-hidden bg-soft">
              <img
                src={product.images[activeImage]}
                alt={`${product.name} – view ${activeImage + 1}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-white px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] text-primary">
                  {product.badge}
                </span>
              )}
              {['chevronLeft', 'chevronRight'].map((dir) => (
                <button
                  key={dir}
                  onClick={() => showImage(activeImage + (dir === 'chevronLeft' ? -1 : 1))}
                  aria-label={dir === 'chevronLeft' ? 'Previous image' : 'Next image'}
                  className={cn(
                    'absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-white/90 text-primary opacity-0 shadow-soft transition hover:bg-white group-hover:opacity-100',
                    dir === 'chevronLeft' ? 'left-3' : 'right-3'
                  )}
                >
                  <Icon name={dir} size={20} />
                </button>
              ))}
              <span className="absolute bottom-3 right-3 bg-primary/80 px-2 py-0.5 text-xs text-white">
                {activeImage + 1} / {total}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={cn(
                    'aspect-square overflow-hidden border-2 transition',
                    i === activeImage ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
                  )}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div>
            <h1 className="text-[clamp(30px,3.6vw,42px)] font-semibold">{product.name}</h1>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">SKU: {product.sku}</p>

            <div className="mt-3 flex items-center gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="star" size={14} filled />
              ))}
              <span className="ml-2 text-[13px] text-muted">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="mt-5 leading-relaxed text-muted">{product.description}</p>

            <p className="my-6 font-heading text-[34px] font-semibold text-primary">
              {formatPrice(product.price, true)}
            </p>

            {isRing && (
              <div className="mb-6">
                <div className="mb-3 flex items-center gap-4">
                  <label htmlFor="ring-size" className="text-xs font-medium uppercase tracking-[0.16em]">
                    Size
                  </label>
                  <span className="h-px flex-1 bg-line" />
                  <Link to="/contact" className="text-xs text-muted underline hover:text-accent">
                    Size Guide
                  </Link>
                </div>
                <div className="relative max-w-sm">
                  <select
                    id="ring-size"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full appearance-none border border-line bg-white px-4 py-3 pr-10 outline-none focus:border-accent"
                  >
                    {RING_SIZES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <Icon
                    name="chevronDown"
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-primary"
                  />
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Button onClick={handleAdd} className="w-full sm:w-auto">
                <Icon name="bag" size={18} />
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
              </Button>
              <Button to="/contact" variant="outline" full>
                <Icon name="calendar" size={18} />
                Book an Appointment
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-primary">
              <button onClick={() => toggleWishlist(product.id)} className="flex items-center gap-2 hover:text-accent">
                <Icon name="heart" size={18} filled={wished} className={wished ? 'text-red-700' : ''} />
                {wished ? 'Added to wishlist' : 'Add to wishlist'}
              </button>
              <button
                onClick={() => {
                  const ok = toggleCompare(product.id);
                  setCompareFull(!ok);
                  if (!ok) setTimeout(() => setCompareFull(false), 2500);
                }}
                className={cn('flex items-center gap-2 hover:text-accent', isCompared(product.id) && 'text-accent-dark')}
              >
                <Icon name="compare" size={18} />
                {compareFull ? 'Compare list is full (max 4)' : isCompared(product.id) ? 'Added to compare' : 'Compare'}
              </button>
              <button onClick={handleShare} className="flex items-center gap-2 hover:text-accent">
                <Icon name="share" size={18} />
                {copied ? 'Link copied' : 'Share'}
              </button>
            </div>

            <div className="mt-8 border-b border-line">
              <Accordion title="Specifications" defaultOpen>
                <dl className="text-sm">
                  {specs.map(([term, value]) => (
                    <div key={term} className="grid grid-cols-[140px_1fr] gap-4 border-b border-line py-3 last:border-0">
                      <dt className="font-medium text-primary">{term}</dt>
                      <dd className="text-right text-muted">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p className="text-sm text-muted">
                  Complimentary fully insured shipping. Made-to-order pieces ship within 2–3 weeks. Returns and
                  exchanges are accepted within 30 days in original condition.
                </p>
              </Accordion>
              <Accordion title="Care & Warranty">
                <p className="text-sm text-muted">
                  Every piece includes a lifetime warranty with complimentary cleaning, prong checks and polishing.
                  Store separately and avoid contact with harsh chemicals.
                </p>
              </Accordion>
            </div>

            <ul className="mt-6 grid gap-2.5 text-sm text-muted sm:grid-cols-3">
              {[
                ['truck', 'Free insured shipping'],
                ['refresh', '30-day returns'],
                ['shield', 'Lifetime warranty'],
              ].map(([icon, text]) => (
                <li key={text} className="flex items-center gap-2">
                  <Icon name={icon} size={18} className="text-accent" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section bg-soft">
          <div className="container">
            <h2 className="mb-9 text-center text-4xl">You May Also Like</h2>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-7">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
