import { useMemo, useState } from 'react';
import { NavLink, useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import { CATEGORIES, getCategory } from '../../data/categories';
import { getProductsByCategory } from '../../data/products';
import { cn } from '../../utils/helpers';

const SORT_OPTIONS = {
  featured: { label: 'Featured', fn: (a, b) => a.id - b.id },
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
};

const METALS = ['All', 'Platinum', 'White Gold', 'Yellow Gold', 'Rose Gold'];

const tabClass = ({ isActive }) =>
  cn(
    'border-b pb-1 transition-colors hover:border-accent hover:text-primary',
    isActive ? 'border-accent text-primary' : 'border-transparent text-muted'
  );

const selectClass = 'rounded border border-line bg-white px-3 py-2 normal-case tracking-normal';

export default function Shop() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim().toLowerCase();
  const [sort, setSort] = useState('featured');
  const [metal, setMetal] = useState('All');

  const current = getCategory(category);

  const products = useMemo(() => {
    const list = getProductsByCategory(category).filter(
      (p) =>
        (metal === 'All' || p.metal === metal) &&
        (!query || `${p.name} ${p.metal} ${p.sku}`.toLowerCase().includes(query))
    );
    return [...list].sort(SORT_OPTIONS[sort].fn);
  }, [category, sort, metal, query]);

  const title = query ? `Results for “${searchParams.get('q')}”` : current ? current.name : 'All Jewelry';

  return (
    <>
      <section className="bg-soft py-16 text-center">
        <div className="container">
          <h1 className="text-[clamp(34px,5vw,52px)]">{title}</h1>
          <p className="mt-2 text-muted">Handcrafted with certified, conflict-free diamonds.</p>
        </div>
      </section>

      <section className="container pb-[88px]">
        <nav aria-label="Categories" className="label-caps flex flex-wrap justify-center gap-x-7 gap-y-2 border-b border-line py-7">
          <NavLink end to="/shop" className={tabClass}>All</NavLink>
          {CATEGORIES.map((c) => (
            <NavLink key={c.slug} to={`/shop/${c.slug}`} className={tabClass}>
              {c.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 pt-6">
          <span className="text-sm text-muted">{products.length} items</span>
          <div className="label-caps flex gap-5">
            <label className="flex items-center gap-2">
              Metal
              <select value={metal} onChange={(e) => setMetal(e.target.value)} className={selectClass}>
                {METALS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
                {Object.entries(SORT_OPTIONS).map(([key, opt]) => (
                  <option key={key} value={key}>{opt.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {products.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-10">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <p className="py-20 text-center text-muted">No pieces match your filters.</p>
        )}
      </section>
    </>
  );
}
