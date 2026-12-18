import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../common/Icon/Icon';
import { MAX_COMPARE, useCart } from '../../../context/CartContext';
import { CATEGORIES } from '../../../data/categories';
import { PRODUCTS } from '../../../data/products';
import { cn, formatPrice } from '../../../utils/helpers';

// Popup list of all pieces, used by the "+ Add a piece" slots (tray and compare page)
export function ComparePicker({ open, onClose }) {
  const { compare, toggleCompare } = useCart();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const full = compare.length >= MAX_COMPARE;

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!q || `${p.name} ${p.metal} ${p.shape}`.toLowerCase().includes(q))
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Add a piece to compare">
      <div className="absolute inset-0 animate-fade-up bg-black/45 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative flex max-h-[85vh] w-full max-w-xl animate-fade-up flex-col overflow-hidden rounded-t-3xl bg-noir-50 shadow-2xl sm:rounded-3xl">
        <div className="border-b border-white/10 px-6 pb-4 pt-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-heading text-[28px] leading-tight text-white">
                Add a <em className="text-accent">piece</em>
              </p>
              <p className="mt-1 text-[13px] text-white/55">
                {compare.length} of {MAX_COMPARE} selected{full && ' · remove one to add another'}
              </p>
            </div>
            <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full hover:bg-noir-100">
              <Icon name="close" size={18} />
            </button>
          </div>

          <label className="mt-4 flex items-center gap-3 rounded-full border border-white/10 px-4 focus-within:border-white/40">
            <Icon name="search" size={17} className="text-white/55" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, metal or shape…"
              className="w-full bg-transparent py-2.5 text-[14px] outline-none placeholder:text-white/55"
            />
          </label>

          <div className="no-scrollbar -mx-6 mt-3 flex gap-2 overflow-x-auto px-6">
            {[{ slug: 'all', name: 'All' }, ...CATEGORIES].map((c) => (
              <button
                key={c.slug}
                onClick={() => setCategory(c.slug)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-1.5 text-[13px] transition-colors',
                  category === c.slug ? 'border-accent bg-accent text-noir' : 'border-white/10 text-white hover:border-white/40'
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <ul data-lenis-prevent className="flex-1 overflow-y-auto px-3 py-3">
          {list.map((p) => {
            const added = compare.includes(p.id);
            const disabled = full && !added;
            return (
              <li key={p.id}>
                <button
                  onClick={() => toggleCompare(p.id)}
                  disabled={disabled}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors',
                    disabled ? 'cursor-not-allowed opacity-45' : 'hover:bg-noir-100'
                  )}
                >
                  <img src={p.images[0]} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-heading text-[18px] text-white">{p.name}</span>
                    <span className="block truncate text-[12px] text-white/55">
                      {p.metal} · {formatPrice(p.price)}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'flex shrink-0 items-center gap-1 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]',
                      added ? 'bg-noir-100 text-accent' : 'border border-white/40 text-white'
                    )}
                  >
                    {added ? (
                      <>
                        <Icon name="check" size={12} strokeWidth="2.5" /> Added
                      </>
                    ) : (
                      'Add'
                    )}
                  </span>
                </button>
              </li>
            );
          })}
          {!list.length && <li className="py-12 text-center text-[14px] text-white/55">No pieces found.</li>}
        </ul>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
          <span className="text-[13px] text-white/55">Tap a piece to add or remove it</span>
          <button
            onClick={onClose}
            className="rounded-full bg-accent px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

// Floating "Compare (n)" tab at the bottom of the screen; opens a tray with the selected pieces
export default function CompareBar() {
  const { compare, toggleCompare, clearCompare } = useCart();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const closePicker = useCallback(() => setPickerOpen(false), []);
  const prevCount = useRef(compare.length);

  // Little bounce on the tab whenever a piece is added
  useEffect(() => {
    if (compare.length > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 600);
      prevCount.current = compare.length;
      return () => clearTimeout(t);
    }
    prevCount.current = compare.length;
    if (!compare.length) setOpen(false);
    return undefined;
  }, [compare.length]);

  // Close the tray when the page changes
  useEffect(() => setOpen(false), [pathname]);

  if (!compare.length || pathname === '/compare') return null;

  const products = compare.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  const emptySlots = MAX_COMPARE - products.length;
  const canCompare = products.length >= 2;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex flex-col items-center">
        {/* Tab */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={cn(
            'flex items-center gap-2.5 rounded-t-2xl border border-b-0 border-white/10 bg-noir-50 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_-10px_30px_-12px_rgba(15,28,46,0.25)] transition-transform',
            bump && 'animate-[bounce_0.6s_ease-in-out_1]'
          )}
        >
          <Icon name="compare" size={16} />
          Compare
          <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-accent px-1 text-[11px] text-noir">
            {products.length}
          </span>
          <Icon name="chevronDown" size={15} className={cn('transition-transform duration-300', !open && 'rotate-180')} />
        </button>

        {/* Tray */}
        <div
          className={cn(
            'w-full overflow-hidden border-t border-white/10 bg-noir-50 shadow-[0_-20px_40px_-20px_rgba(15,28,46,0.3)] transition-all duration-500 ease-out',
            open ? 'max-h-[420px]' : 'max-h-0 border-t-0'
          )}
        >
          <div className="container flex flex-col gap-5 py-5 lg:flex-row lg:items-center">
            <ul className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-4">
              {products.map((p) => (
                <li key={p.id} className="relative flex items-center gap-3 rounded-xl border border-white/10 p-2.5 pr-8">
                  <img src={p.images[0]} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <Link to={`/product/${p.slug}`} className="line-clamp-2 font-heading text-[16px] leading-tight text-white hover:text-accent">
                      {p.name}
                    </Link>
                    <span className="text-[13px] font-medium text-white/55">{formatPrice(p.price)}</span>
                  </div>
                  <button
                    onClick={() => toggleCompare(p.id)}
                    aria-label={`Remove ${p.name} from compare`}
                    className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full text-white/55 hover:bg-noir-100 hover:text-white"
                  >
                    <Icon name="close" size={13} />
                  </button>
                </li>
              ))}
              {Array.from({ length: emptySlots }).map((_, i) => (
                <li key={`empty-${i}`} className={cn(i > 0 && 'hidden md:block')}>
                  <button
                    onClick={() => setPickerOpen(true)}
                    className="flex h-full min-h-[78px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 p-2.5 text-[13px] text-white/55 transition-colors hover:border-white/40 hover:bg-noir-100 hover:text-white"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-noir-100 text-[18px] leading-none">+</span>
                    Add a piece
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-4 lg:flex-col lg:items-stretch">
              <Link
                to="/compare"
                aria-disabled={!canCompare}
                onClick={(e) => !canCompare && e.preventDefault()}
                className={cn(
                  'flex flex-1 items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors',
                  canCompare ? 'bg-accent text-noir hover:bg-champagne' : 'cursor-not-allowed bg-white/20 text-white/50'
                )}
              >
                Compare Now
                <Icon name="arrowRight" size={14} />
              </Link>
              <button onClick={clearCompare} className="text-[13px] text-white/55 underline-offset-4 hover:text-white hover:underline">
                Clear all
              </button>
            </div>
          </div>
          {!canCompare && (
            <p className="container -mt-2 pb-4 text-[12px] text-white/55">Add at least one more piece to compare.</p>
          )}
        </div>
      </div>
      {/* Outside the bar so it layers above the header */}
      <ComparePicker open={pickerOpen} onClose={closePicker} />
    </>
  );
}
