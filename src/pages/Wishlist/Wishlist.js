import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { formatPrice } from '../../utils/helpers';

const SUGGESTIONS = 4;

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
    <>
      <section className="bg-soft py-12 lg:py-14">
        <div className="container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-muted">
            <Link to="/" className="hover:text-primary">Home</Link>
            <Icon name="chevronRight" size={12} />
            <span className="text-primary">Wishlist</span>
          </nav>

          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent-dark">
                <span className="h-px w-10 bg-accent" />
                Saved For Later
              </span>
              <h1 className="mt-3 text-[44px] leading-[1.05] md:text-[56px]">
                My <em className="text-accent-dark">Wishlist</em>
              </h1>
            </div>

            {products.length > 0 && (
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-[13px] text-muted">
                    {products.length} {products.length === 1 ? 'piece' : 'pieces'} saved
                  </p>
                  <p className="font-heading text-[24px] text-primary">{formatPrice(total)}</p>
                </div>
                <button
                  onClick={clearWishlist}
                  className="rounded-full border border-primary/25 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="container py-10 lg:py-14">
        {products.length > 0 ? (
          <>
            <p className="mb-8 flex items-center gap-2 text-[13px] text-muted">
              <Icon name="heart" size={14} filled className="text-red-600" />
              Tap the heart on a piece to remove it from your wishlist.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {products.map((p) => (
                <div key={p.id} className="animate-fade-up">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="rounded-2xl border border-dashed border-line px-6 py-16 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-soft text-red-600">
                <Icon name="heart" size={28} />
              </span>
              <p className="mt-5 font-heading text-[30px] text-primary">Your wishlist is empty</p>
              <p className="mx-auto mt-2 max-w-md text-muted">
                Tap the heart on any piece you love and it will be saved here, ready for when you are.
              </p>
              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-accent-dark"
              >
                Explore Jewelry <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div className="mt-14">
              <h2 className="mb-8 text-center text-[32px] md:text-[40px]">
                You Might <em className="text-accent-dark">Love</em>
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-6">
                {suggestions.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}
