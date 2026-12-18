import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import { ComparePicker } from '../../components/layout/CompareBar/CompareBar';
import { MAX_COMPARE, useCart } from '../../context/CartContext';
import { getCategory, getRingStyle } from '../../data/categories';
import { METAL_COLORS, PRODUCTS } from '../../data/products';
import { cn, formatPrice } from '../../utils/helpers';

// Each spec row: label, the value used to spot differences, and optional custom display
const ROWS = [
  { label: 'Price', value: (p) => p.price, show: (p) => <span className="font-medium text-white">{formatPrice(p.price)}</span> },
  { label: 'SKU', value: (p) => p.sku },
  { label: 'Category', value: (p) => getCategory(p.category)?.name },
  { label: 'Ring Style', value: (p) => getRingStyle(p.style)?.name || '—' },
  {
    label: 'Metal',
    value: (p) => p.metal,
    show: (p) => (
      <span className="inline-flex items-center gap-2">
        <span className="h-3 w-3 rounded-full ring-1 ring-white/10" style={{ background: METAL_COLORS[p.metal] }} />
        {p.metal}
      </span>
    ),
  },
  { label: 'Diamond Shape', value: (p) => p.shape },
  { label: 'Carat Weight', value: (p) => (p.carat > 0 ? `${p.carat.toFixed(2)} ct` : '—') },
  { label: 'Color', value: (p) => (p.carat > 0 ? p.color : '—') },
  { label: 'Clarity', value: (p) => (p.carat > 0 ? p.clarity : '—') },
  { label: 'Setting Type', value: (p) => p.setting },
  { label: 'Certificate', value: (p) => p.certificate },
  {
    label: 'Availability',
    value: (p) => p.availability,
    show: (p) => (
      <span className={cn('inline-flex items-center gap-1.5', p.availability === 'In Stock' ? 'text-emerald-700' : 'text-white/55')}>
        <span className={cn('h-1.5 w-1.5 rounded-full', p.availability === 'In Stock' ? 'bg-emerald-600' : 'bg-white/40')} />
        {p.availability}
      </span>
    ),
  },
  {
    label: 'Rating',
    value: (p) => p.rating,
    show: (p) => (
      <span className="inline-flex items-center gap-1">
        <Icon name="star" size={13} filled className="text-accent" />
        {p.rating} <span className="text-white/55">({p.reviews})</span>
      </span>
    ),
  },
];

export default function Compare() {
  const { compare, toggleCompare, clearCompare } = useCart();
  const [onlyDiff, setOnlyDiff] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const closePicker = useCallback(() => setPickerOpen(false), []);
  const products = compare.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  const rows = ROWS.map((row) => ({
    ...row,
    differs: new Set(products.map((p) => row.value(p))).size > 1,
  })).filter((row) => !onlyDiff || row.differs);

  // Label column + one equal column per piece (+ the "add" slot); fixed shares so photos never stretch the page
  const slots = products.length + (products.length < MAX_COMPARE ? 1 : 0);
  const columns = `180px repeat(${slots}, minmax(0, 1fr))`;
  const minWidth = 180 + slots * 220;

  return (
    <>
      <section className="bg-noir-100 py-12 lg:py-14">
        <div className="container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-white/55">
            <Link to="/" className="hover:text-white">Home</Link>
            <Icon name="chevronRight" size={12} />
            <span className="text-white">Compare</span>
          </nav>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-10 bg-accent" />
                Side by Side
              </span>
              <h1 className="mt-3 text-[44px] leading-[1.05] md:text-[56px]">
                Compare <em className="text-accent">Pieces</em>
              </h1>
            </div>
            {products.length > 0 && (
              <div className="flex items-center gap-6">
                <label className="flex cursor-pointer items-center gap-3 text-[14px] text-white">
                  <input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} className="peer sr-only" />
                  <span className="relative h-6 w-11 rounded-full bg-white/15 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-accent peer-checked:after:translate-x-5" />
                  Show only differences
                </label>
                <button onClick={clearCompare} className="text-[13px] text-white/55 underline-offset-4 hover:text-white hover:underline">
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="container py-10 lg:py-14">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 px-6 py-20 text-center">
            <Icon name="compare" size={36} className="mx-auto text-accent" />
            <p className="mt-4 font-heading text-[28px] text-white">Nothing to compare yet</p>
            <p className="mt-2 text-white/55">
              Tap the <Icon name="compare" size={14} className="inline" /> button on any piece to add it here (up to {MAX_COMPARE}).
            </p>
            <button
              onClick={() => setPickerOpen(true)}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
            >
              Choose Pieces <Icon name="arrowRight" size={14} />
            </button>
          </div>
        ) : (
          <div className="no-scrollbar -mx-6 overflow-x-auto px-6">
            <div style={{ minWidth }}>
              {/* Product heads */}
              <div className="grid gap-4" style={{ gridTemplateColumns: columns }}>
                <div className="flex flex-col justify-end pb-4 text-[13px] text-white/55">
                  {products.length} of {MAX_COMPARE} selected
                </div>
                {products.map((p) => (
                  <div key={p.id} className="group relative">
                    <Link to={`/product/${p.slug}`} className="block aspect-[4/3] overflow-hidden rounded-2xl bg-noir-100">
                      <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </Link>
                    <button
                      onClick={() => toggleCompare(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white shadow-sm hover:bg-accent hover:text-noir"
                    >
                      <Icon name="close" size={15} />
                    </button>
                    <Link to={`/product/${p.slug}`} className="mt-4 block font-heading text-[22px] leading-snug text-white hover:text-accent">
                      {p.name}
                    </Link>
                    <Link
                      to={`/product/${p.slug}`}
                      className="mt-3 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-accent hover:text-accent"
                    >
                      View Details <Icon name="arrowRight" size={13} />
                    </Link>
                  </div>
                ))}
                {products.length < MAX_COMPARE && (
                  <button
                    onClick={() => setPickerOpen(true)}
                    className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/10 text-white/55 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-noir-100 text-[24px] leading-none">+</span>
                    <span className="text-[13px]">{products.length < 2 ? 'Add a piece to compare' : 'Add another piece'}</span>
                  </button>
                )}
              </div>

              {/* Spec rows */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
                {rows.map((row, i) => (
                  <div
                    key={row.label}
                    className={cn('grid gap-4 px-0 text-[14px]', i % 2 ? 'bg-noir-50' : 'bg-noir-100/60')}
                    style={{ gridTemplateColumns: columns }}
                  >
                    <div className="flex items-center gap-2 px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
                      {row.label}
                      {row.differs && products.length > 1 && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" title="Values differ" />
                      )}
                    </div>
                    {products.map((p) => (
                      <div key={p.id} className="flex items-center py-4 pr-4 text-white/85">
                        {row.show ? row.show(p) : row.value(p)}
                      </div>
                    ))}
                    {products.length < MAX_COMPARE && <div />}
                  </div>
                ))}
                {rows.length === 0 && (
                  <p className="px-5 py-10 text-center text-white/55">These pieces share the same details.</p>
                )}
              </div>
              {products.length > 1 && (
                <p className="mt-4 flex items-center gap-2 text-[12px] text-white/55">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> marks details that differ between pieces
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      <ComparePicker open={pickerOpen} onClose={closePicker} />
    </>
  );
}
