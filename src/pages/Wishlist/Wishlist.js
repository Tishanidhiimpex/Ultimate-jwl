import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import Money from '../../components/motion/Money';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';

const SUGGESTIONS = 4;

// Gold-edged card wrapper: lifts, glows and catches a shine on hover
function WishCard({ product, index }) {
  return (
    <div className="group/w relative animate-rise" style={{ animationDelay: `${index * 110}ms` }}>
      <span className="pointer-events-none absolute -inset-2 rounded-3xl opacity-0 transition-all duration-500 group-hover/w:opacity-100 group-hover/w:shadow-[0_20px_50px_-24px_rgba(184,151,90,0.55)]" />
      <div className="relative transition-transform duration-500 ease-out group-hover/w:-translate-y-1.5">
        <ProductCard product={product} />
      </div>
    </div>
  );
}

export default function Wishlist() {
  const { wishlist, clearWishlist } = useCart();

  // Most recently saved first
  const products = [...wishlist]
    .reverse()
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);
  const total = products.reduce((sum, p) => sum + p.price, 0);

  // Shown when the wishlist is empty: most-reviewed pieces
  const suggestions = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, SUGGESTIONS);

  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal>
      <section className="relative overflow-hidden bg-noir-100 py-12 lg:py-14">
        <span className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-float rounded-full bg-accent/10 blur-[100px] motion-reduce:animate-none" />
        <div className="container relative">
          <nav aria-label="Breadcrumb" className="flex animate-fade-down items-center gap-2 text-[13px] text-white/55">
            <Link to="/" className="hover:text-white">Home</Link>
            <Icon name="chevronRight" size={12} />
            <span className="text-white">Wishlist</span>
          </nav>

          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-10 origin-left animate-line-grow bg-accent" />
                Saved For Later
              </span>
              <SplitText
                as="h1"
                delay={150}
                className="mt-3 text-[44px] leading-[1.05] md:text-[56px]"
                parts={['My ', { t: 'Wishlist', c: 'italic text-gold-shimmer' }]}
              />
            </div>

            {products.length > 0 && (
              <div className="flex animate-rise items-center gap-6 [animation-delay:400ms]">
                <div className="text-right">
                  {/* key: the count pops when it changes */}
                  <p key={products.length} className="animate-fade-up text-[13px] text-white/55">
                    {products.length} {products.length === 1 ? 'piece' : 'pieces'} saved
                  </p>
                  <Money value={total} className="font-heading text-[24px] text-gold-shimmer" />
                </div>
                <button
                  onClick={clearWishlist}
                  className="group relative overflow-hidden rounded-full border border-white/25 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-accent hover:text-noir"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="relative">Clear all</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Extra bottom room: the footer overlaps the page by 48px */}
      <section className="container pb-24 pt-10 lg:pb-32 lg:pt-14">
        {products.length > 0 ? (
          <>
            <p className="mb-8 flex animate-fade-up items-center gap-2 text-[13px] text-white/55">
              <Icon name="heart" size={14} filled className="animate-heartbeat text-red-500" />
              Tap the heart on a piece to remove it from your wishlist.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {products.map((p, i) => (
                <WishCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="relative animate-rise overflow-hidden rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
              <span className="pointer-events-none absolute left-1/2 top-8 h-48 w-48 -translate-x-1/2 rounded-full bg-red-500/10 blur-[80px]" />
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-red-500/30 bg-noir-100 text-red-500">
                <Icon name="heart" size={28} className="animate-heartbeat" />
                <Sparkles always spots={[{ x: 10, y: 10, size: 12, delay: 0 }, { x: 92, y: 30, size: 10, delay: 800 }, { x: 75, y: 95, size: 11, delay: 1600 }]} />
              </span>
              <p className="relative mt-5 font-heading text-[30px] text-white">Your wishlist is empty</p>
              <p className="relative mx-auto mt-2 max-w-md text-white/55">
                Tap the heart on any piece you love and it will be saved here, ready for when you are.
              </p>
              <Link
                to="/shop"
                className="group relative mt-7 inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir transition-all duration-500 hover:bg-champagne hover:shadow-[0_14px_40px_-12px_rgba(184,151,90,0.8)]"
              >
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 group-hover:left-[150%]" />
                <span className="relative">Explore Jewelry</span>
                <Icon name="arrowRight" size={14} className="relative transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-14">
              <SplitText as="h2" className="mb-8 block text-center text-[32px] md:text-[40px]" parts={['You Might ', { t: 'Love', c: 'italic text-gold-shimmer' }]} />
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-6">
                {suggestions.map((p, i) => (
                  <Reveal key={p.id} variant="up" delay={i * 110}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
