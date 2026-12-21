import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useParams, useSearchParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import Reveal from '../../components/motion/Reveal';
import useInView from '../../components/motion/useInView';
import NotFound from '../NotFound/NotFound';
import ShopStories from '../../sections/shop/ShopStories/ShopStories';
import { CATEGORIES, CATEGORY_TYPES, RING_STYLES, getCategoryType, getRingStyle, getShopPage, isOfType } from '../../data/categories';
import {
  CERTIFICATES,
  METAL_COLORS,
  SETTING_TYPES,
  PRODUCTS,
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
  // Start opened if a ticked option sits in the hidden part (e.g. arriving from a shape link)
  const [showAll, setShowAll] = useState(() => selected.some((o) => group.options.indexOf(o) >= VISIBLE_OPTIONS));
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
// Sort dropdown styled like the rest of the site (the browser's own <select> list can't be styled)
function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const entries = Object.entries(SORT_OPTIONS);

  // Close on a click outside or Escape
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', away);
    document.addEventListener('touchstart', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('touchstart', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const pick = (key) => {
    onChange(key);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative flex-1 sm:flex-none">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'flex w-full items-center gap-1.5 rounded-full border bg-noir-50 py-3 pl-5 pr-4 text-[13px] text-white/55 transition-colors duration-300 sm:min-w-[230px]',
          open ? 'border-accent/60' : 'border-white/10 hover:border-white/25'
        )}
      >
        Sort:
        <span className="font-medium text-white">{SORT_OPTIONS[value].label}</span>
        <Icon name="chevronDown" size={14} className={cn('ml-auto text-accent transition-transform duration-300', open && 'rotate-180')} />
      </button>

      <ul
        role="listbox"
        aria-label="Sort products"
        className={cn(
          'absolute right-0 top-full z-30 mt-2 w-full min-w-[230px] origin-top overflow-hidden rounded-2xl border border-white/10 bg-noir-100/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-300',
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-2 scale-95 opacity-0'
        )}
      >
        {entries.map(([key, opt], i) => {
          const on = key === value;
          return (
            <li key={key} role="option" aria-selected={on}>
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => pick(key)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
                  e.preventDefault();
                  const items = e.currentTarget.closest('ul').querySelectorAll('button');
                  items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
                }}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-[13px] outline-none transition-colors duration-200',
                  on ? 'bg-accent/15 text-champagne' : 'text-white/75 hover:bg-white/[0.06] hover:text-white focus-visible:bg-white/[0.06] focus-visible:text-white'
                )}
              >
                {opt.label}
                {on && <Icon name="check" size={14} className="text-accent" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// The types of a category as a row of chips; the open one is filled gold. A long row scrolls sideways
// (arrows, drag, swipe or mouse wheel), its edges fade where there is more to see, and the open chip is
// brought into view.
function TypeTabs({ tabs, label }) {
  const row = useRef(null);
  const [more, setMore] = useState({ left: false, right: false }); // more chips hidden on that side

  const slide = (dir) => row.current.scrollBy({ left: dir * row.current.clientWidth * 0.7, behavior: 'smooth' });

  useEffect(() => {
    const el = row.current;
    const measure = () => {
      const { scrollWidth: sw, clientWidth: cw, scrollLeft: sl } = el;
      setMore({ left: sl > 2, right: sl < sw - cw - 2 });
    };
    // Open tab into view (only the row moves, not the page)
    const active = el.querySelector('[aria-current="page"]');
    if (active) {
      // measured on screen (offsetLeft is off while the tabs animate in)
      const a = active.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      el.scrollTo({ left: el.scrollLeft + a.left - r.left - (r.width - a.width) / 2, behavior: 'instant' });
    }
    measure();
    // Vertical wheel scrolls the row sideways while there is room to go
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    // Mouse: press and drag the row sideways (a drag does not count as a click on a chip)
    let drag = null;
    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft, moved: false };
    };
    const onMove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        el.setPointerCapture(e.pointerId);
        el.style.cursor = 'grabbing';
      }
      el.scrollLeft = drag.left - dx;
    };
    const onUp = (e) => {
      if (!drag) return;
      if (drag.moved) {
        el.releasePointerCapture?.(e.pointerId);
        el.style.cursor = '';
        // swallow the click that follows the drag (and only that one: dropped again right after)
        const swallow = (c) => {
          c.preventDefault();
          c.stopPropagation();
        };
        el.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 0);
      }
      drag = null;
    };
    const noNativeDrag = (e) => e.preventDefault(); // links would otherwise be dragged as links
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('dragstart', noNativeDrag);
    el.addEventListener('scroll', measure, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    // re-measure when the row changes width (window resize, arrows appearing)
    const sized = new ResizeObserver(measure);
    sized.observe(el);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('dragstart', noNativeDrag);
      el.removeEventListener('scroll', measure);
      el.removeEventListener('wheel', onWheel);
      sized.disconnect();
    };
  }, []);

  return (
    <nav aria-label={label} className="mt-9 flex items-center gap-3">
      {(more.left || more.right) && (
        <button
          type="button"
          onClick={() => slide(-1)}
          disabled={!more.left}
          aria-label="Scroll types left"
          className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-champagne disabled:pointer-events-none disabled:opacity-30 sm:grid"
        >
          <Icon name="chevronLeft" size={16} />
        </button>
      )}
      <ul
        ref={row}
        data-lenis-prevent
        className="no-scrollbar -my-3 flex min-w-0 flex-1 cursor-grab select-none gap-2 overflow-x-auto py-3"
        style={{
          // soft fade on a side with more chips behind it
          maskImage: `linear-gradient(90deg, ${more.left ? 'transparent, #000 48px' : '#000, #000'}, ${more.right ? '#000 calc(100% - 48px), transparent' : '#000, #000'})`,
        }}
      >
        {tabs.map((t, i) => (
          <li key={t.to} className="shrink-0 animate-fade-up" style={{ animationDelay: `${500 + i * 40}ms` }}>
            <NavLink
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                cn(
                  'block whitespace-nowrap rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-300',
                  isActive
                    ? 'border-accent bg-accent text-noir shadow-[0_8px_24px_-10px_rgba(184,151,90,0.9)]'
                    : 'border-white/10 bg-white/[0.03] text-white/70 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 hover:text-champagne'
                )
              }
            >
              {t.label}
            </NavLink>
          </li>
        ))}
      </ul>
      {(more.left || more.right) && (
        <button
          type="button"
          onClick={() => slide(1)}
          disabled={!more.right}
          aria-label="Scroll types right"
          className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-champagne disabled:pointer-events-none disabled:opacity-30 sm:grid"
        >
          <Icon name="chevronRight" size={16} />
        </button>
      )}
    </nav>
  );
}

function CardReveal({ index, columns, children }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  return (
    <div ref={ref} className={inView ? "animate-rise" : "opacity-0"} style={{ animationDelay: `${(index % columns) * 90}ms` }}>
      {children}
    </div>
  );
}

export default function Shop() {
  const { category, style, type } = useParams();
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  // ?shape=Pear (from the "Shop by Shape" cards) starts with that shape ticked
  const shapeParam = (searchParams.get('shape') || '').toLowerCase();
  const shape = SHAPE_OPTIONS.find((s) => s.toLowerCase() === shapeParam);
  const initialFilters = shape ? { ...EMPTY_FILTERS, shape: [shape] } : EMPTY_FILTERS;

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

  const current = getShopPage(category);
  // This page's pieces: one category, several (a collection such as all rings) or everything
  const pagePieces = current?.categories ? PRODUCTS.filter((p) => current.categories.includes(p.category)) : getProductsByCategory(category);
  if (category && !current) return <NotFound />;
  const name = current ? current.name : 'All Jewelry';
  // A type inside the category (/shop/necklaces/riviera)
  const kind = type && getCategoryType(category, type);
  if (type && !kind) return <NotFound />;
  const types = CATEGORY_TYPES[category];
  const typeTabs = types && [{ label: `All ${name}`, to: `/shop/${category}`, end: true }, ...types.map((t) => ({ label: t.name, to: `/shop/${category}/${t.slug}` }))];
  const tabs = [
    { label: 'All', to: '/shop', end: true, image: CATEGORIES[0].image },
    ...CATEGORIES.map((c) => ({ label: c.name, to: `/shop/${c.slug}`, image: c.image })),
  ];

  if (kind) {
    return (
      <Listing
        key={`type-${category}-${type}`}
        products={pagePieces.filter((p) => isOfType(p, kind))}
        eyebrow={name}
        title={kind.name}
        description={current.description}
        crumbs={[{ label: 'Shop', to: '/shop' }, { label: name, to: `/shop/${category}` }, { label: kind.name }]}
        tabs={tabs}
        typeTabs={typeTabs}
        typesLabel={`${name} types`}
        searchLabel={`${kind.name.toLowerCase()} ${name.toLowerCase()}`}
        emptyHint={{
          title: `No ${kind.name.toLowerCase()} pieces online yet`,
          text: 'Our specialists can show you more in the showroom or on a call.',
          to: `/shop/${category}`,
          cta: `See all ${name.toLowerCase()}`,
        }}
      />
    );
  }

  return (
    <Listing
      key={`category-${category}-${q}-${shape || ''}`}
      products={pagePieces}
      initialQuery={q}
      initialFilters={initialFilters}
      eyebrow={q ? 'Search' : undefined}
      title={q ? `Results for “${q}”` : name}
      plainTitle={Boolean(q)}
      description={current ? current.description : 'Handcrafted fine jewelry set with certified, conflict-free diamonds.'}
      crumbs={current ? [{ label: 'Shop', to: '/shop' }, { label: name }] : [{ label: 'Shop' }]}
      tabs={tabs}
      typeTabs={typeTabs}
      typesLabel={`${name} types`}
      searchLabel={name.toLowerCase()}
    />
  );
}

function Listing({ products: pageProducts, initialQuery = '', initialFilters = EMPTY_FILTERS, eyebrow, title, plainTitle, description, crumbs, tabs, typeTabs, typesLabel, searchLabel, emptyHint }) {
  const [filters, setFilters] = useState(initialFilters);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [price, setPrice] = useState(null); // null = full range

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
              {/* Small label over the title, only where it says something (the category over a type, "Search") */}
              {eyebrow && (
                <span className="mb-3 flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
                  <span className="h-px w-10 origin-left animate-line-grow bg-accent" />
                  {eyebrow}
                </span>
              )}
              <h1 className="animate-rise text-[44px] leading-[1.05] md:text-[60px]" style={{ animationDelay: '150ms' }}>
                {plainTitle ? title : <StyledTitle text={title} />}
              </h1>
            </div>
            <Reveal as="p" variant="blur" delay={300} className="max-w-md border-l-2 border-accent/50 pl-4 leading-relaxed text-white/55">
              {description}
            </Reveal>
          </div>

          {/* Tabs: the categories on the main shop page and on ring style pages; inside a category, its types
              (Riviera, Tennis, Pendant…) instead, a level down like in the menu */}
          {typeTabs ? (
            <TypeTabs tabs={typeTabs} label={typesLabel} />
          ) : (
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
          )}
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
                <SortMenu value={sort} onChange={setSort} />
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
                key={`${sort}|${JSON.stringify(filters)}|${price}`}
                className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:gap-x-6"
              >
                {products.map((p, i) => (
                  <CardReveal key={p.id} index={i} columns={3}>
                    <ProductCard product={p} />
                  </CardReveal>
                ))}
              </div>
            ) : emptyHint && !pageProducts.length ? (
              // A type with no pieces online yet
              <div className="mt-8 rounded-2xl border border-dashed border-white/10 px-6 py-20 text-center">
                <Icon name="diamond" size={34} className="soft-glow mx-auto text-accent" />
                <p className="mt-4 font-heading text-[26px] text-white">{emptyHint.title}</p>
                <p className="mt-2 text-white/55">{emptyHint.text}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link to={emptyHint.to} className="rounded-full bg-accent px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne">
                    {emptyHint.cta}
                  </Link>
                  <Link
                    to="/book-an-appointment"
                    className="rounded-full border border-white/15 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/85 hover:border-accent hover:text-champagne"
                  >
                    Book an appointment
                  </Link>
                </div>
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
