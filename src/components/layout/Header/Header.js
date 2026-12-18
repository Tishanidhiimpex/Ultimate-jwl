import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../common/Icon/Icon';
import { MAIN_NAV } from '../../../data/navigation';
import { getCategory } from '../../../data/categories';
import { SITE } from '../../../constants/site';
import { useCart } from '../../../context/CartContext';
import { cn } from '../../../utils/helpers';

function CountBadge({ value }) {
  if (!value) return null;
  return (
    <span className="absolute -right-2 -top-1.5 h-4 min-w-4 rounded-full bg-accent px-1 text-center text-[10px] font-medium leading-4 text-white">
      {value}
    </span>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label={`${SITE.name} home`}>
      <span className="font-heading text-[24px] font-semibold uppercase tracking-[0.14em] text-primary sm:text-[28px]">
        {SITE.name}
      </span>
      <span className="mt-1 text-[9px] uppercase tracking-[0.42em] text-accent">{SITE.tagline}</span>
    </Link>
  );
}

const linkLabel = (link) => (typeof link === 'string' ? link : link.label);
const linkTo = (link, item) => (typeof link === 'string' ? item.to : link.to);

function MegaMenu({ item }) {
  return (
    // Outer wrapper keeps a hover "bridge" (pt-3) between the nav link and the floating panel
    <div className="invisible absolute inset-x-0 top-full hidden pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 xl:block">
      {/* Transparent white glass card: the page behind shows through */}
      <div className="relative mx-auto max-w-5xl translate-y-3 overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-brightness-150 transition-transform duration-500 group-focus-within:translate-y-0 group-hover:translate-y-0">
        <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

        <div className="relative grid grid-cols-[230px_1fr_250px] gap-10 p-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-wide4 text-accent-dark">Curated for you</span>
            <p className="mt-3 font-heading text-[34px] font-medium italic leading-[1.1] text-primary">{item.label}</p>
            <span className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-4 text-[14px] leading-relaxed text-ink/70">
              Handpicked designs crafted with certified, conflict-free diamonds.
            </p>
            <Link
              to={item.to}
              className="group/cta mt-auto inline-flex items-center gap-2 self-start rounded-full bg-primary px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-accent-dark"
            >
              Shop all
              <Icon name="arrowRight" size={14} className="transition-transform group-hover/cta:translate-x-1" />
            </Link>
          </div>

          <div className="flex gap-12 border-l border-primary/15 pl-10">
            {item.columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 border-b border-accent/40 pb-2 font-body text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-dark">
                  {col.title}
                </h4>
                <ul>
                  {col.links.map((link) => (
                    <li key={linkLabel(link)}>
                      <Link
                        to={linkTo(link, item)}
                        className="group/link flex items-center py-1 font-heading text-[19px] font-medium text-primary transition-colors hover:text-accent-dark"
                      >
                        <span className="mr-0 h-px w-0 bg-accent transition-all duration-300 group-hover/link:mr-2.5 group-hover/link:w-4" />
                        {linkLabel(link)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Link to={item.to} className="group/card relative block aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-black/10">
            <img
              src={getCategory(item.to.split('/').pop())?.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <span className="text-[10px] font-medium uppercase tracking-wide3 text-accent">New Season</span>
              <p className="mt-1 font-heading text-xl leading-snug">Discover the {item.label} edit</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  // Mega menu is hidden right after a link in it is clicked, until the mouse leaves that nav item
  const [menuClosed, setMenuClosed] = useState(false);
  const searchRef = useRef(null);
  const { cartCount, wishlist } = useCart();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
  }, [drawerOpen]);

  // Focus search input when opened; close search/drawer with Escape
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchRef.current.value.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setSearchOpen(false);
  };

  const iconClass = 'relative text-primary transition-colors duration-300 hover:text-accent';

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b border-line bg-white transition-shadow duration-300',
          scrolled && 'shadow-[0_8px_30px_-12px_rgba(15,28,46,0.15)]'
        )}
      >
        <div className="container flex h-20 items-center justify-between gap-6">
          <Logo />

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden h-full xl:block">
            <ul className="flex h-full items-center gap-8">
              {MAIN_NAV.map((item) => (
                <li
                  key={item.label}
                  className="group flex h-full items-center"
                  onMouseLeave={() => setMenuClosed(false)}
                  onClick={(e) => {
                    const link = e.target.closest('a');
                    if (!link) return;
                    setMenuClosed(true);
                    link.blur(); // otherwise focus-within keeps the menu open
                  }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'relative py-2 text-[15px] font-medium transition-colors duration-300 hover:text-accent',
                        'after:absolute after:inset-x-0 after:bottom-0 after:mx-auto after:h-[1.5px] after:rounded-full after:bg-accent after:transition-all after:duration-300',
                        isActive ? 'text-accent after:w-full' : 'text-primary after:w-0 group-hover:after:w-full'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.columns && !menuClosed && <MegaMenu item={item} />}
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <button onClick={() => setSearchOpen((o) => !o)} aria-label="Search" className={iconClass}>
              <Icon name={searchOpen ? 'close' : 'search'} />
            </button>
            <Link to="/account" aria-label="Account" className={cn(iconClass, 'hidden sm:block')}>
              <Icon name="user" />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className={iconClass}>
              <Icon name="heart" />
              <CountBadge value={wishlist.length} />
            </Link>
            <Link to="/cart" aria-label="Shopping bag" className={iconClass}>
              <Icon name="bag" />
              <CountBadge value={cartCount} />
            </Link>
            <button onClick={() => setDrawerOpen(true)} aria-label="Open menu" className={cn(iconClass, 'xl:hidden')}>
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>

        {/* Search panel */}
        <div
          className={cn(
            'absolute inset-x-0 top-full overflow-hidden border-b border-line bg-white transition-all duration-300',
            searchOpen ? 'visible max-h-60 opacity-100' : 'invisible max-h-0 opacity-0'
          )}
        >
          <form onSubmit={handleSearch} role="search" className="container flex items-center gap-4 py-8">
            <Icon name="search" size={26} className="text-accent" />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search rings, necklaces, earrings..."
              aria-label="Search products"
              className="w-full bg-transparent font-heading text-2xl text-primary outline-none placeholder:text-muted/60 sm:text-3xl"
            />
            <button type="submit" className="label-caps shrink-0 border-b border-primary pb-0.5 text-primary hover:border-accent hover:text-accent">
              Search
            </button>
          </form>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={cn('fixed inset-0 z-[60] xl:hidden', drawerOpen ? 'visible' : 'invisible')}>
        <div
          onClick={() => setDrawerOpen(false)}
          className={cn('absolute inset-0 bg-primary/50 backdrop-blur-sm transition-opacity duration-300', drawerOpen ? 'opacity-100' : 'opacity-0')}
        />
        <aside
          className={cn(
            'absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-500',
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-5">
            <span className="font-heading text-xl uppercase tracking-[0.14em] text-primary">Menu</span>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="text-primary hover:text-accent">
              <Icon name="close" size={24} />
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto px-6 py-2">
            {MAIN_NAV.map((item) => (
              <li key={item.label} className="border-b border-line">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn('flex-1 py-4 text-[13px] font-medium uppercase tracking-[0.16em]', isActive ? 'text-accent' : 'text-primary')
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.columns && (
                    <button
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-label={`Toggle ${item.label}`}
                      className="p-2 text-primary"
                    >
                      <Icon
                        name="chevronDown"
                        size={18}
                        className={cn('transition-transform', expanded === item.label && 'rotate-180')}
                      />
                    </button>
                  )}
                </div>
                {item.columns && expanded === item.label && (
                  <div className="grid grid-cols-2 gap-4 pb-5">
                    {item.columns.map((col) => (
                      <div key={col.title}>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide3 text-accent">{col.title}</p>
                        {col.links.map((link) => (
                          <Link key={linkLabel(link)} to={linkTo(link, item)} className="block py-1 text-sm text-muted hover:text-primary">
                            {linkLabel(link)}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="space-y-2 bg-soft px-6 py-5 text-sm text-primary">
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-accent">
              <Icon name="phone" size={16} className="text-accent" /> {SITE.phone}
            </a>
            <Link to="/contact" className="flex items-center gap-2 hover:text-accent">
              <Icon name="calendar" size={16} className="text-accent" /> Book an Appointment
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
