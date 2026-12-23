import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../common/Icon/Icon';
import { MAIN_NAV } from '../../../data/navigation';
import { getShopPage } from '../../../data/categories';
import { SITE } from '../../../constants/site';
import { useCart } from '../../../context/CartContext';
import { cn } from '../../../utils/helpers';
import { setScrollLocked } from '../../motion/SiteMotion';
import { FLY_LAND, FLY_START } from '../../motion/FlyTo';

function CountBadge({ value }) {
  if (!value) return null;
  return (
    <span key={value} className="badge-bump absolute -right-2 -top-1.5 h-4 min-w-4 rounded-full bg-accent px-1 text-center text-[10px] font-semibold leading-4 text-noir">
      {value}
    </span>
  );
}

// Small label that drops in under a header icon on hover / keyboard focus
function IconTip({ children }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-1/2 top-full z-10 mt-3 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full border border-white/10 bg-noir-100/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-champagne opacity-0 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)] backdrop-blur transition-all duration-300 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-focus-visible/tip:translate-y-0 group-focus-visible/tip:opacity-100"
    >
      {/* little arrow */}
      <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-white/10 bg-noir-100" />
      <span className="relative">{children}</span>
    </span>
  );
}

function Logo({ compact }) {
  // Brand logo (white artwork on transparent, made for the dark header)
  return (
    <Link to="/" className="group flex shrink-0 animate-fade-down items-center" aria-label={`${SITE.name} home`}>
      <img
        src="/img/site/logo.png"
        alt="Ultimate Diamond, New York, since 1959"
        width="640"
        height="480"
        className={cn('w-auto transition-all duration-500 ease-out group-hover:scale-[1.04]', compact ? 'h-[58px] sm:h-[64px]' : 'h-[68px] sm:h-[80px] 2xl:h-[86px]')}
      />
    </Link>
  );
}

// Label that rolls up to a gold copy of itself on hover
function RollText({ children, active }) {
  return (
    <span className="relative block overflow-hidden">
      <span className={cn('block transition-transform duration-500 ease-out group-hover:-translate-y-full', active && 'text-champagne')}>
        {children}
      </span>
      <span aria-hidden="true" className="absolute inset-0 block translate-y-full text-champagne transition-transform duration-500 ease-out group-hover:translate-y-0">
        {children}
      </span>
    </span>
  );
}

// A menu link: an outside site (href, new tab) or a page of this site (to)
function MenuLink({ link, className, children, end, ...rest }) {
  if (link.href) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={typeof className === 'function' ? className({ isActive: false }) : className} {...rest}>
        {typeof children === 'function' ? children({ isActive: false }) : children}
      </a>
    );
  }
  return (
    <NavLink to={link.to} end={end} className={className} {...rest}>
      {children}
    </NavLink>
  );
}

const linkLabel = (link) => (typeof link === 'string' ? link : link.label);
// A column link as MenuLink takes it: a label alone goes to the menu item's own page
const linkTarget = (link, item) => (typeof link === 'string' ? { to: item.to, href: item.href } : link);

function MegaMenu({ item }) {
  const wide = item.columns.length > 2; // e.g. Jewelry: Rings / Earrings / Necklaces / Bracelets
  return (
    // Outer wrapper keeps a hover "bridge" (pt-3) between the nav link and the floating panel
    <div className="pointer-events-none invisible absolute inset-x-0 top-full hidden pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 xl:block">
      {/* Thin hover bridge between the nav link and the card */}
      <span className={`pointer-events-auto absolute inset-x-0 top-0 mx-auto h-3 ${wide ? 'max-w-7xl' : 'max-w-5xl'}`} />
      {/* Dark glass card */}
      <div className={`pointer-events-auto relative mx-auto ${wide ? 'max-w-7xl' : 'max-w-5xl'} translate-y-3 overflow-hidden rounded-2xl border border-white/10 bg-noir/90 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-transform duration-500 group-focus-within:translate-y-0 group-hover:translate-y-0`}>
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
        <span className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" />

        <div className="relative grid grid-cols-[230px_1fr_250px] gap-10 p-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-medium uppercase tracking-wide4 text-accent">{item.eyebrow || 'Curated for you'}</span>
            <p className="mt-3 font-heading text-[34px] font-light italic leading-[1.1] text-white">{item.label}</p>
            <span className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-4 text-[14px] leading-relaxed text-white/55">
              {item.description || 'Handpicked designs crafted with certified, conflict-free diamonds.'}
            </p>
            <MenuLink
              link={item}
              className="group/cta mt-auto inline-flex items-center gap-2 self-start rounded-full bg-accent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-noir transition-colors hover:bg-champagne"
            >
              {item.cta || 'Shop all'}
              <Icon name="arrowRight" size={14} className={cn('transition-transform group-hover/cta:translate-x-1', item.href && '-rotate-45')} />
            </MenuLink>
          </div>

          <div className={`flex border-l border-white/10 pl-10 ${wide ? 'gap-8' : 'gap-12'}`}>
            {item.columns.map((col) => (
              <div key={col.title} className={wide ? 'min-w-0 flex-1' : undefined}>
                <h4 className="mb-4 border-b border-accent/30 pb-2 font-body text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
                  {col.to ? (
                    <Link to={col.to} className="transition-colors hover:text-champagne">
                      {col.title}
                    </Link>
                  ) : (
                    col.title
                  )}
                </h4>
                <ul className={col.split ? 'columns-2 gap-x-12' : undefined}>
                  {col.links.map((link) => (
                    <li key={linkLabel(link)} className={col.split ? 'break-inside-avoid' : undefined}>
                      <MenuLink
                        link={linkTarget(link, item)}
                        className={`group/link flex items-center py-1 font-heading text-white/80 transition-colors hover:text-champagne ${wide ? 'text-[17px]' : 'text-[19px]'}`}
                      >
                        <span className="mr-0 h-px w-0 bg-accent transition-all duration-300 group-hover/link:mr-2.5 group-hover/link:w-4" />
                        {linkLabel(link)}
                      </MenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <MenuLink link={item} className="group/card relative block aspect-[4/5] overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
            <img
              src={item.image || getShopPage(item.to.split('/').pop())?.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <span className="pointer-events-none absolute inset-3 rounded-lg border border-accent/0 transition-all duration-500 group-hover/card:inset-2 group-hover/card:border-accent/60" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <span className="text-[10px] font-medium uppercase tracking-wide3 text-accent">{item.cardEyebrow || 'New Season'}</span>
              <p className="mt-1 font-heading text-xl leading-snug">{item.cardTitle || `Discover the ${item.label} edit`}</p>
            </div>
          </MenuLink>
        </div>
      </div>
    </div>
  );
}

// Small dropdown for menu items with a plain list of links (e.g. About)
function DropMenu({ item }) {
  return (
    <div className="invisible absolute left-1/2 top-full hidden -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 xl:block">
      <ul className={cn('relative w-64 translate-y-3  overflow-hidden rounded-2xl border border-white/10 bg-noir/95 p-3 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-transform duration-500 group-focus-within:translate-y-0 group-hover:translate-y-0')}>
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
        {item.links.map((link, i) => (
          <li
            key={link.to || link.href}
            className="translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
            style={{ transitionDelay: `${80 + i * 60}ms` }}
          >
            <MenuLink
              link={link}
              end
              className={({ isActive }) =>
                cn(
                  "group/link flex items-center justify-between rounded-xl px-4 py-3 font-heading text-[19px] transition-colors duration-300",
                  isActive ? "bg-white/[0.04] text-champagne" : "text-white/80 hover:bg-white/[0.04] hover:text-champagne"
                )
              }
            >
              {link.label}
              <Icon name="arrowRight" size={14} className={cn('text-accent transition-all duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100', link.href ? '-rotate-45 opacity-60' : '-translate-x-2 opacity-0')} />
            </MenuLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false); // slides away while scrolling down, returns on scroll up
  // Mega menu is hidden right after a link in it is clicked, until the mouse leaves that nav item
  const [menuClosed, setMenuClosed] = useState(false);
  const searchRef = useRef(null);
  const navRef = useRef(null);
  const { cartCount, wishlist } = useCart();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setHidden(false);
  }, [pathname]);

  // Something is flying to the bag / wishlist icon (components/motion/FlyTo.js): show the
  // header so the icon is there, and give the icon a little shake when it lands
  useEffect(() => {
    const onStart = () => setHidden(false);
    const onLand = (e) => {
      const el = document.querySelector(`[data-fly-target="${e.detail}"]`);
      if (!el) return;
      el.classList.remove('fly-land');
      void el.offsetWidth; // restart the animation
      el.classList.add('fly-land');
    };
    window.addEventListener(FLY_START, onStart);
    window.addEventListener(FLY_LAND, onLand);
    return () => {
      window.removeEventListener(FLY_START, onStart);
      window.removeEventListener(FLY_LAND, onLand);
    };
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    setScrollLocked(drawerOpen);
  }, [drawerOpen]);

  // Focus search input when opened; close search/drawer with Escape
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
        if (navRef.current?.contains(document.activeElement)) document.activeElement.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  // A click outside the nav drops the focus that keeps a dropdown open
  useEffect(() => {
    const onDown = (e) => {
      const nav = navRef.current;
      if (nav && !nav.contains(e.target) && nav.contains(document.activeElement)) document.activeElement.blur();
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchRef.current.value.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setSearchOpen(false);
  };

  const iconClass = 'group/tip relative text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:text-champagne focus-visible:text-champagne';

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-all duration-500',
          scrolled
            ? 'border-white/10 bg-noir/85 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-noir',
          hidden && !searchOpen ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <div className={cn('container flex items-center justify-between gap-4 transition-[height] duration-500 2xl:gap-6', scrolled ? 'h-[76px]' : 'h-24')}>
          <Logo compact={scrolled} />

          {/* Desktop navigation */}
          <nav ref={navRef} aria-label="Main" className="hidden h-full xl:block">
            <ul className="flex h-full items-center gap-6 2xl:gap-9">
              {MAIN_NAV.map((item, i) => (
                <li
                  key={item.label}
                  className={cn("group flex h-full animate-fade-down items-center", item.links && "relative")}
                  // 'backwards' so no transform stays on the <li> afterwards: a transform would
                  // become the mega menu's positioning box and squeeze it to the item's width
                  style={{ animationDelay: `${150 + i * 70}ms`, animationFillMode: 'backwards' }}
                  onMouseLeave={() => setMenuClosed(false)}
                  onClick={(e) => {
                    const link = e.target.closest('a');
                    if (!link) return;
                    setMenuClosed(true);
                    link.blur(); // otherwise focus-within keeps the menu open
                  }}
                >
                  <MenuLink
                    link={item}
                    className={({ isActive }) =>
                      cn(
                        'relative flex items-center gap-1 whitespace-nowrap py-2 text-[15px] font-normal tracking-[0.03em] text-white/80 2xl:gap-1.5 2xl:text-[15.5px]',
                        'after:absolute after:inset-x-0 after:bottom-0 after:mx-auto after:h-px after:bg-gradient-to-r after:from-transparent after:via-accent after:to-transparent after:transition-all after:duration-500',
                        isActive ? 'after:w-full' : 'after:w-0 group-hover:after:w-full'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <RollText active={isActive}>{item.label}</RollText>
                        {(item.columns || item.links) && (
                          <Icon name="chevronDown" size={14} className="text-white/40 transition-transform duration-300 group-hover:rotate-180 group-hover:text-accent" />
                        )}
                      </>
                    )}
                  </MenuLink>
                  {item.columns && !menuClosed && <MegaMenu item={item} />}
                  {item.links && !menuClosed && <DropMenu item={item} />}
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 animate-fade-down items-center gap-5 2xl:gap-6" style={{ animationDelay: '500ms' }}>
            <button onClick={() => setSearchOpen((o) => !o)} aria-label="Search" data-magnetic="0.45" className={iconClass}>
              <Icon name={searchOpen ? 'close' : 'search'} size={22} />
              <IconTip>{searchOpen ? 'Close search' : 'Search'}</IconTip>
            </button>
            <Link to="/account" aria-label="Account" data-magnetic="0.45" className={cn(iconClass, 'hidden sm:block')}>
              <Icon name="user" size={22} />
              <IconTip>Account</IconTip>
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" data-magnetic="0.45" data-fly-target="wishlist" className={iconClass}>
              <Icon name="heart" size={22} />
              <CountBadge value={wishlist.length} />
              <IconTip>Wishlist{wishlist.length > 0 && ` · ${wishlist.length}`}</IconTip>
            </Link>
            <Link to="/cart" aria-label="Cart" data-magnetic="0.45" data-fly-target="cart" className={iconClass}>
              <Icon name="bag" size={22} />
              <CountBadge value={cartCount} />
              <IconTip>Cart{cartCount > 0 && ` · ${cartCount}`}</IconTip>
            </Link>
            <button onClick={() => setDrawerOpen(true)} aria-label="Open menu" data-magnetic="0.45" className={cn(iconClass, 'xl:hidden')}>
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>

        {/* Gold hairline that appears once the page is scrolled */}
        <span
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 h-px origin-center bg-gradient-to-r from-transparent via-accent/60 to-transparent transition-transform duration-700',
            scrolled ? 'scale-x-100' : 'scale-x-0'
          )}
        />

        {/* Search panel (one layer below the icon row, so the icon tooltips show over it) */}
        <div
          className={cn(
            'absolute inset-x-0 top-full -z-10 overflow-hidden border-b border-white/10 bg-noir-50/95 backdrop-blur-xl transition-all duration-500',
            searchOpen ? 'visible max-h-32 opacity-100' : 'invisible max-h-0 opacity-0'
          )}
        >
          <form
            onSubmit={handleSearch}
            role="search"
            className={cn('container py-4 transition-all duration-500', searchOpen ? 'translate-y-0' : '-translate-y-3')}
          >
            {/* Slim pill, centred, like the search field on the shop page */}
            <div className="mx-auto flex h-12 max-w-2xl items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] pl-5 pr-1.5 transition-colors focus-within:border-accent/60">
              <Icon name="search" size={17} className="shrink-0 text-accent" />
              <input
                ref={searchRef}
                type="search"
                placeholder="Search rings, necklaces, earrings..."
                aria-label="Search products"
                className="h-full w-full min-w-0 bg-transparent text-[15px] text-white outline-none placeholder:text-white/35"
              />
              <button
                type="submit"
                className="h-9 shrink-0 rounded-full bg-accent px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-champagne"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={cn('fixed inset-0 z-[60] xl:hidden', drawerOpen ? 'visible' : 'invisible')}>
        <div
          onClick={() => setDrawerOpen(false)}
          className={cn('absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500', drawerOpen ? 'opacity-100' : 'opacity-0')}
        />
        <aside
          className={cn(
            'absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col border-l border-white/10 bg-noir text-white shadow-2xl transition-transform duration-500 ease-out',
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <span className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" />

          <div className="relative flex items-center justify-between border-b border-white/10 px-6 py-5">
            <span className="font-heading text-xl uppercase tracking-[0.14em] text-white">Menu</span>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="text-white transition-transform duration-300 hover:rotate-90 hover:text-accent">
              <Icon name="close" size={24} />
            </button>
          </div>

          <ul data-lenis-prevent className="relative flex-1 overflow-y-auto px-6 py-2">
            {MAIN_NAV.map((item, i) => (
              <li
                key={item.label}
                className={cn('border-b border-white/10 transition-all duration-500 ease-out', drawerOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0')}
                style={{ transitionDelay: drawerOpen ? `${150 + i * 60}ms` : '0ms' }}
              >
                <div className="flex items-center justify-between">
                  <MenuLink
                    link={item}
                    className={({ isActive }) =>
                      cn('flex-1 py-4 font-heading text-[22px]', isActive ? 'italic text-champagne' : 'text-white')
                    }
                  >
                    {item.label}
                  </MenuLink>
                  {(item.columns || item.links) && (
                    <button
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-label={`Toggle ${item.label}`}
                      className="p-2 text-white/70"
                    >
                      <Icon
                        name="chevronDown"
                        size={18}
                        className={cn('transition-transform duration-300', expanded === item.label && 'rotate-180 text-accent')}
                      />
                    </button>
                  )}
                </div>
                {item.links && expanded === item.label && (
                  <div className="animate-fade-up pb-4">
                    {item.links.map((link) => (
                      <MenuLink key={link.to || link.href} link={link} className="flex items-center gap-2 py-1.5 text-sm text-white/60 hover:text-champagne">
                        <span className="h-px w-3 bg-accent/60" />
                        {link.label}
                      </MenuLink>
                    ))}
                  </div>
                )}
                {item.columns && expanded === item.label && (
                  <div className="grid animate-fade-up grid-cols-2 gap-4 pb-5">
                    {item.description && item.href && <p className="col-span-2 text-[13px] leading-relaxed text-white/55">{item.description}</p>}
                    {item.columns.map((col) => (
                      <div key={col.title}>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide3 text-accent">{col.to ? <Link to={col.to}>{col.title}</Link> : col.title}</p>
                        {col.links.map((link) => (
                          <MenuLink key={linkLabel(link)} link={linkTarget(link, item)} className="block py-1 text-sm text-white/55 hover:text-champagne">
                            {linkLabel(link)}
                          </MenuLink>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="relative space-y-2 border-t border-white/10 bg-noir-50 px-6 py-5 text-sm text-white/80">
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-champagne">
              <Icon name="phone" size={16} className="text-accent" /> {SITE.phone}
            </a>
            <Link to="/book-an-appointment" className="flex items-center gap-2 hover:text-champagne">
              <Icon name="calendar" size={16} className="text-accent" /> Book an Appointment
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
