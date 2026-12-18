import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useParams, useSearchParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import Reveal from '../../components/motion/Reveal';
import useInView from '../../components/motion/useInView';
import NotFound from '../NotFound/NotFound';
import ShopStories from '../../sections/shop/ShopStories/ShopStories';
import { CATEGORIES, RING_STYLES, getCategory, getRingStyle } from '../../data/categories';
import {
  CERTIFICATES,
  METAL_COLORS,
  SETTING_TYPES,
  SHAPE_OPTIONS,
  getProductsByCategory,
  getProductsByStyle,
} from '../../data/products';
import { cn, formatPrice } from '../../utils/helpers';

// Checkbox filter groups, in sidebar order
const FILTER_GROUPS = [
  { key: 'availability', title: 'Availability', options: ['In Stock', 'Made to Order'] },
  { key: 'metal', title: 'Metal Type', options: Object.keys(METAL_COLORS) },
  { key: 'setting', title: 'Setting Type', options: SETTING_TYPES },
  { key: 'shape', title: 'Diamond Shape', options: SHAPE_OPTIONS },
  { key: 'certificate', title: 'Certificate', options: CERTIFICATES },
];

const VISIBLE_OPTIONS = 8; // longer lists get a "Show more" button
const PRICE_STEP = 50;

// Last word of a title in gold italic: "Engagement Rings" -> Engagement <em>Rings</em>
const StyledTitle = ({ text }) => {
  const words = text.split(' ');
  const last = words.pop();
  return (
    <>
      {words.length > 0 && `${words.join(' ')} `}
      <em className="text-accent">{last}</em>
    </>
  );
};

const SORT_OPTIONS = {
  featured: { label: 'Featured', fn: (a, b) => b.reviews - a.reviews },
  newest: { label: 'Newest', fn: (a, b) => b.id - a.id },
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
};

const EMPTY_FILTERS = Object.fromEntries(FILTER_GROUPS.map((g) => [g.key, []]));

// Products that pass every selected filter and the price range
// (skipKey ignores one group, so its option counts show what selecting it would give)
const applyFilters = (list, filters, price, skipKey) =>
  list.filter(
    (p) =>
      FILTER_GROUPS.every((g) => g.key === skipKey || !filters[g.key].length || filters[g.key].includes(p[g.key])) &&
      (skipKey === 'price' || !price || (p.price >= price[0] && p.price <= price[1]))
  );

function Accordion({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-white/10 py-5">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="font-heading text-[20px] text-white">{title}</span>
        <Icon name="chevronDown" size={16} className={cn('text-white/55 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      {/* grid-rows 0fr -> 1fr animates the height smoothly */}
      <div className={cn('grid transition-[grid-template-rows,opacity] duration-500 ease-out', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
        <div className="overflow-hidden">
          <div className="pt-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ group, selected, counts, onToggle }) {
  const [showAll, setShowAll] = useState(false);
  const hidden = group.options.length - VISIBLE_OPTIONS;
  const options = showAll || hidden <= 0 ? group.options : group.options.slice(0, VISIBLE_OPTIONS);

  return (
    <Accordion title={group.title}>
      <ul className="space-y-2.5">
        {options.map((option) => {
          const checked = selected.includes(option);
          const count = counts[option];
          const disabled = !count && !checked;
          return (
            <li key={option}>
              <label
                className={cn(
                  'group flex items-center gap-3 text-[14px]',
                  disabled ? 'cursor-default text-white/30' : 'cursor-pointer text-white/85'
                )}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => onToggle(group.key, option)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    'grid h-[18px] w-[18px] shrink-0 place-items-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent',
                    checked ? 'border-accent bg-accent text-noir' : 'border-white/10 bg-noir-50',
                    !disabled && !checked && 'group-hover:border-white/40'
                  )}
                >
                  {checked && <Icon name="check" size={12} strokeWidth="2.5" />}
                </span>
                {group.key === 'metal' && (
                  <span
                    className={cn('h-3 w-3 shrink-0 rounded-full ring-1 ring-white/10', disabled && 'opacity-50')}
                    style={{ background: METAL_COLORS[option] }}
                  />
                )}
                <span className="flex-1">{option}</span>
                <span className="text-[12px] text-white/55">{count}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {hidden > 0 && (
        <button
          onClick={() => setShowAll((v) => !v)}
          className="mt-3 flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-white"
        >
          {showAll ? 'Show less' : `Show ${hidden} more`}
          <Icon name="chevronDown" size={14} className={cn('transition-transform', showAll && 'rotate-180')} />
        </button>
      )}
    </Accordion>
  );
}

// Two-handle price slider: two range inputs stacked on one track
const thumb =
  'pointer-events-none absolute inset-x-0 top-1/2 h-0 w-full -translate-y-1/2 appearance-none bg-transparent ' +
  '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:bg-noir [&::-webkit-slider-thumb]:shadow ' +
  '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[14px] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-accent [&::-moz-range-thumb]:bg-noir';

function PriceRange({ bounds, value, onChange }) {
  const [min, max] = bounds;
  const [lo, hi] = value || bounds;
  const pct = (v) => (max === min ? 0 : ((v - min) / (max - min)) * 100);

  return (
    <Accordion title="Price Range">
      <div className="flex items-center justify-between text-[14px] font-medium text-white">
        <span>{formatPrice(lo)}</span>
        <span>{formatPrice(hi)}</span>
      </div>
      <div className="relative mx-2 mb-2 mt-5 h-[18px]">
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/15" />
        <div
          className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-accent"
          style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }}
        />
        <input
          type="range"
          aria-label="Minimum price"
          min={min}
          max={max}
          step={PRICE_STEP}
          value={lo}
          onChange={(e) => onChange([Math.min(Number(e.target.value), hi - PRICE_STEP), hi])}
          className={thumb}
        />
        <input
          type="range"
          aria-label="Maximum price"
          min={min}
          max={max}
          step={PRICE_STEP}
          value={hi}
          onChange={(e) => onChange([lo, Math.max(Number(e.target.value), lo + PRICE_STEP)])}
          className={thumb}
        />
      </div>
    </Accordion>
  );
}

// One page for every product listing: all jewelry, a category, a ring style or a search
// Number that rolls smoothly to its new value
function RollingCount({ value }) {
  const [shown, setShown] = useState(value);
  const fromRef = useRef(value);
  useEffect(() => {
    const from = fromRef.current;
    if (from === value) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 500, 1);
      const v = Math.round(from + (value - from) * (1 - Math.pow(1 - t, 3)));
      setShown(v);
      fromRef.current = v;
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <span className="tabular-nums text-champagne">{shown}</span>;
}

// Product card that rises in when it scrolls into view, staggered across the row
function CardReveal({ index, columns, children }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  return (
    <div ref={ref} className={inView ? "animate-rise" : "opacity-0"} style={{ animationDelay: `${(index % columns) * 90}ms` }}>
      {children}
    </div>
  );
}

export default function Shop() {
  const { category, style } = useParams();
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';

  if (style) {
    const ringStyle = getRingStyle(style);
    if (!ringStyle) return <NotFound />;
    return (
      <Listing
        key={`style-${style}`}
        products={getProductsByStyle(style)}
        eyebrow="Ring Style"
        title={`${ringStyle.name} Rings`}
        description={ringStyle.description}
        crumbs={[{ label: 'Engagement Rings', to: '/shop/engagement-rings' }, { label: ringStyle.name }]}
        tabs={RING_STYLES.map((s) => ({ label: s.name, to: `/ring-styles/${s.slug}`, image: s.image }))}
        searchLabel={`${ringStyle.name.toLowerCase()} rings`}
      />
    );
  }

  const current = getCategory(category);
  if (category && !current) return <NotFound />;
  const name = current ? current.name : 'All Jewelry';

  return (
    <Listing
      key={`category-${category}-${q}`}
      products={getProductsByCategory(category)}
      initialQuery={q}
      eyebrow={q ? 'Search' : 'Collection'}
      title={q ? `Results for “${q}”` : name}
      plainTitle={Boolean(q)}
      description={current ? current.description : 'Handcrafted fine jewelry set with certified, conflict-free diamonds.'}
      crumbs={current ? [{ label: 'Shop', to: '/shop' }, { label: name }] : [{ label: 'Shop' }]}
      tabs={[
        { label: 'All', to: '/shop', end: true, image: CATEGORIES[0].image },
        ...CATEGORIES.map((c) => ({ label: c.name, to: `/shop/${c.slug}`, image: c.image })),
      ]}
      searchLabel={name.toLowerCase()}
    />
  );
}

function Listing({ products: pageProducts, initialQuery = '', eyebrow, title, plainTitle, description, crumbs, tabs, searchLabel }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [price, setPrice] = useState(null); // null = full range
  const [columns, setColumns] = useState(4); // products per row on large screens

  // Slider limits: this page's cheapest and most expensive piece
  const bounds = useMemo(() => {
    const prices = pageProducts.map((p) => p.price);
    if (!prices.length) return [0, 0];
    return [
      Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP,
      Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP,
    ];
  }, [pageProducts]);

  // Lock page scroll while the mobile filter panel is open
  useEffect(() => {
    document.body.style.overflow = filtersOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [filtersOpen]);

  const base = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pageProducts.filter(
      (p) => !q || `${p.name} ${p.metal} ${p.shape} ${p.category} ${p.sku}`.toLowerCase().includes(q)
    );
  }, [pageProducts, query]);

  const products = useMemo(
    () => [...applyFilters(base, filters, price)].sort(SORT_OPTIONS[sort].fn),
    [base, filters, price, sort]
  );

  // How many products each option would show, given the other selected filters
  const counts = useMemo(
    () =>
      Object.fromEntries(
        FILTER_GROUPS.map((g) => {
          const pool = applyFilters(base, filters, price, g.key);
          return [g.key, Object.fromEntries(g.options.map((o) => [o, pool.filter((p) => p[g.key] === o).length]))];
        })
      ),
    [base, filters, price]
  );

  const toggle = (key, option) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(option) ? prev[key].filter((o) => o !== option) : [...prev[key], option],
    }));

  const activeChips = [
    ...FILTER_GROUPS.flatMap((g) => filters[g.key].map((option) => ({ key: g.key, option, label: option }))),
    ...(price ? [{ key: 'price', label: `${formatPrice(price[0])} – ${formatPrice(price[1])}` }] : []),
  ];
  const removeChip = (chip) => (chip.key === 'price' ? setPrice(null) : toggle(chip.key, chip.option));
  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setPrice(null);
  };

  return (
    <>
      {/* Header */}
      <section data-no-reveal className="bg-noir-100 pb-10 pt-8 lg:pb-12">
        <div className="container">
          <nav aria-label="Breadcrumb" className="flex animate-fade-up flex-wrap items-center gap-2 text-[13px] text-white/55">
            <Link to="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <Icon name="chevronRight" size={12} />
                {c.to ? (
                  <Link to={c.to} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-10 origin-left animate-line-grow bg-accent" />
                {eyebrow}
              </span>
              <h1 className="mt-3 animate-rise text-[44px] leading-[1.05] md:text-[60px]" style={{ animationDelay: '150ms' }}>
                {plainTitle ? title : <StyledTitle text={title} />}
              </h1>
            </div>
            <Reveal as="p" variant="blur" delay={300} className="max-w-md border-l-2 border-accent/50 pl-4 leading-relaxed text-white/55">
              {description}
            </Reveal>
          </div>

          {/* Style tabs */}
          <ul className="no-scrollbar -mx-1 mt-9 flex gap-3 overflow-x-auto px-1 pb-1">
            {tabs.map((t, i) => (
              <li key={t.to} className="shrink-0 animate-rise" style={{ animationDelay: `${400 + i * 70}ms` }}>
                <NavLink
                  to={t.to}
                  end={t.end}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-5 text-[14px] transition-colors duration-300',
                      isActive
                        ? 'border-accent bg-accent/10 text-champagne shadow-[0_0_24px_-8px_rgba(184,151,90,0.6)]'
                        : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-accent/50 hover:text-white'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <img
                        src={t.image}
                        alt=""
                        className={cn(
                          'h-9 w-9 rounded-full bg-black object-cover ring-1 transition-all duration-300',
                          isActive ? 'ring-accent' : 'ring-white/10 group-hover:ring-accent/50'
                        )}
                      />
                      {t.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container py-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:items-start lg:gap-12">
          {/* Filters: sidebar on desktop, slide-in panel on mobile */}
          <div
            onClick={() => setFiltersOpen(false)}
            className={cn(
              'fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden',
              filtersOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
            )}
          />
          <aside
            data-lenis-prevent
            className={cn(
              'fixed inset-y-0 left-0 z-50 w-[300px] max-w-[85vw] overflow-y-auto bg-noir-50 px-6 pb-8 transition-transform duration-300',
              // Desktop: sticks below the header and scrolls on its own, without moving the page
              'lg:sticky lg:top-[100px] lg:z-auto lg:max-h-[calc(100vh-120px)] lg:w-auto lg:max-w-none lg:translate-x-0 lg:overscroll-contain lg:bg-transparent lg:p-0 no-scrollbar',
              filtersOpen ? 'translate-x-0' : '-translate-x-full'
            )}
          >
            <div className="flex items-center justify-between border-b border-white/10 py-5 lg:pt-0">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white">Filter By</span>
              <div className="flex items-center gap-3">
                {activeChips.length > 0 && (
                  <button onClick={clearAll} className="text-[13px] text-accent underline-offset-4 hover:underline">
                    Clear all
                  </button>
                )}
                <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="lg:hidden">
                  <Icon name="close" size={20} />
                </button>
              </div>
            </div>

            {FILTER_GROUPS.map((g) => (
              <FilterGroup key={g.key} group={g} selected={filters[g.key]} counts={counts[g.key]} onToggle={toggle} />
            ))}
            {bounds[1] > bounds[0] && (
              <PriceRange
                bounds={bounds}
                value={price}
                onChange={(v) => setPrice(v[0] <= bounds[0] && v[1] >= bounds[1] ? null : v)}
              />
            )}

            <button
              onClick={() => setFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-accent py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir lg:hidden"
            >
              Show {products.length} {products.length === 1 ? 'Piece' : 'Pieces'}
            </button>
          </aside>

          {/* Results */}
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-white/10 bg-noir-50 px-5 transition-colors focus-within:border-white/40">
                <Icon name="search" size={18} className="text-white/55" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${searchLabel}…`}
                  className="w-full bg-transparent py-3 text-[14px] outline-none placeholder:text-white/55"
                />
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-noir-50 px-5 py-3 text-[13px] text-white lg:hidden"
                >
                  <Icon name="menu" size={16} />
                  Filters{activeChips.length > 0 && ` (${activeChips.length})`}
                </button>
                <label className="relative flex flex-1 items-center rounded-full border border-white/10 bg-noir-50 pl-5 pr-10 text-[13px] text-white/55 sm:flex-none">
                  Sort:
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="cursor-pointer appearance-none bg-transparent py-3 pl-1.5 font-medium text-white outline-none"
                  >
                    {Object.entries(SORT_OPTIONS).map(([key, opt]) => (
                      <option key={key} value={key}>{opt.label}</option>
                    ))}
                  </select>
                  <Icon name="chevronDown" size={14} className="pointer-events-none absolute right-4 text-white" />
                </label>
                {/* Grid size: 3 or 4 per row (desktop) */}
                <div className="relative hidden rounded-full border border-white/10 bg-noir-50 p-1 xl:flex" role="group" aria-label="Products per row">
                  <span className={cn('absolute inset-y-1 w-10 rounded-full bg-accent transition-transform duration-500 ease-out', columns === 4 ? 'translate-x-10' : 'translate-x-0')} />
                  {[3, 4].map((n) => (
                    <button
                      key={n}
                      onClick={() => setColumns(n)}
                      aria-pressed={columns === n}
                      aria-label={`${n} per row`}
                      className={cn('relative grid h-9 w-10 place-items-center transition-colors duration-300', columns === n ? 'text-noir' : 'text-white/60 hover:text-white')}
                    >
                      <span className="flex gap-[3px]">
                        {Array.from({ length: n }).map((_, k) => (
                          <span key={k} className="h-3.5 w-[3px] rounded-full bg-current" />
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[13px] text-white/55">
                <RollingCount value={products.length} /> {products.length === 1 ? 'piece' : 'pieces'}
              </span>
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.label}`}
                  onClick={() => removeChip(chip)}
                  className="chip-pop flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 py-1.5 pl-3.5 pr-2.5 text-[13px] text-white transition-colors hover:bg-accent hover:text-noir"
                >
                  {chip.label}
                  <Icon name="close" size={13} />
                </button>
              ))}
            </div>

            {products.length ? (
              // data-no-reveal: the grid animates itself. The key changes with filters/sort/price, so the
              // cards reshuffle in with a fresh staggered entrance (typing in search does not re-trigger it).
              <div
                data-no-reveal
                key={`${sort}|${JSON.stringify(filters)}|${price}|${columns}`}
                className={cn('mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:gap-x-5', columns === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3')}
              >
                {products.map((p, i) => (
                  <CardReveal key={p.id} index={i} columns={columns}>
                    <ProductCard product={p} />
                  </CardReveal>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed border-white/10 px-6 py-20 text-center">
                <Icon name="diamond" size={34} className="soft-glow mx-auto text-accent" />
                <p className="mt-4 font-heading text-[26px] text-white">Nothing matches your filters</p>
                <p className="mt-2 text-white/55">Try removing a filter or searching for something else.</p>
                <button
                  onClick={() => {
                    clearAll();
                    setQuery('');
                  }}
                  className="mt-6 rounded-full bg-accent px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <ShopStories />
    </>
  );
}
