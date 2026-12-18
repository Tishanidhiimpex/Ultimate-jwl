import { Link } from 'react-router-dom';
import Icon from '../../common/Icon/Icon';
import { FOOTER_NAV } from '../../../data/navigation';
import { SITE, SOCIAL_LINKS } from '../../../constants/site';

export default function Footer() {
  const year = new Date().getFullYear();
  const contacts = [
    { icon: 'pin', label: SITE.address },
    { icon: 'mail', label: SITE.email, href: `mailto:${SITE.email}` },
    { icon: 'phone', label: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
  ];

  return (
    <footer className="relative bg-primary text-[14px] text-white/70">
      {/* Gold hairline on top */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

      <div className="container grid gap-12 pb-14 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:pt-20">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-block">
            <span className="block font-heading text-[30px] uppercase leading-none tracking-[0.14em] text-white">
              {SITE.name}
            </span>
            <span className="mt-2 block text-[10px] uppercase tracking-[0.4em] text-accent">{SITE.tagline}</span>
          </Link>
          <p className="mt-6 max-w-xs leading-relaxed">
            Ethically sourced, certified diamonds crafted into timeless jewelry for every milestone.
          </p>

          <ul className="mt-6 space-y-3">
            {contacts.map((c) => (
              <li key={c.icon} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-accent">
                  <Icon name={c.icon} size={15} />
                </span>
                {c.href ? (
                  <a href={c.href} className="transition-colors hover:text-accent">{c.label}</a>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex gap-2.5">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon name={s.label.toLowerCase()} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Link columns */}
        {FOOTER_NAV.map((col) => (
          <div key={col.title}>
            <h4 className="font-body text-[12px] font-medium uppercase tracking-[0.25em] text-accent">{col.title}</h4>
            <span className="mt-3 block h-px w-8 bg-accent/50" />
            <ul className="mt-6 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-0 transition-all duration-300 hover:gap-2 hover:text-white"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-[13px] sm:flex-row">
          <p>&copy; {year} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/about" className="transition-colors hover:text-white">Terms of Service</Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent"
            >
              <Icon name="arrowUp" size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
