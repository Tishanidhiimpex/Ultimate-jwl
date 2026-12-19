import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../common/Icon/Icon';
import Reveal from '../../motion/Reveal';
import { scrollToTop } from '../../motion/SiteMotion';
import { FOOTER_NAV } from '../../../data/navigation';
import { SITE, SOCIAL_LINKS } from '../../../constants/site';

// Round certification badge with slowly rotating text
function Seal({ id, ring, label }) {
  return (
    <span className="relative grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-accent/50 bg-black text-center transition-transform duration-500 hover:scale-105">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow text-accent/70 [animation-duration:30s]" aria-hidden="true">
        <defs>
          <path id={`seal-${id}`} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-current font-body uppercase" style={{ fontSize: 9, letterSpacing: 1.6 }}>
          <textPath href={`#seal-${id}`}>{ring}</textPath>
        </text>
      </svg>
      <span className="font-heading text-[9.5px] leading-tight text-champagne">{label}</span>
    </span>
  );
}

// Back-to-top button wrapped in a gold ring that fills as the page is scrolled
function BackToTop() {
  const ringRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(1 - p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <button
      onClick={() => scrollToTop()}
      aria-label="Back to top"
      data-magnetic="0.4"
      className="group relative grid h-11 w-11 place-items-center rounded-full text-accent hover:bg-accent hover:text-noir"
    >
      <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="22" cy="22" r="21" fill="none" stroke="rgba(184,151,90,0.25)" strokeWidth="1" />
        <circle ref={ringRef} cx="22" cy="22" r="21" fill="none" stroke="#e6cf9c" strokeWidth="1.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
      </svg>
      <Icon name="arrowUp" size={16} className="relative transition-transform duration-500 group-hover:-translate-y-1" />
    </button>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const contacts = [
    { icon: 'pin', label: SITE.address, href: SITE.mapUrl },
    { icon: 'mail', label: SITE.email, href: `mailto:${SITE.email}` },
    { icon: 'phone', label: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
  ];

  return (
    // Lighter charcoal panel with a rounded top, so the footer stands apart from the black page above it
    <footer className="relative z-10 -mt-8 overflow-hidden rounded-t-[2rem] border-t border-white/10 bg-gradient-to-b from-noir-100 to-noir-50 text-[14px] text-white/65 lg:-mt-12 lg:rounded-t-[3rem]">
      {/* Gold edge + soft glow along the top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[700px] -translate-x-1/2 rounded-full bg-accent/[0.12] blur-[120px]" />

      <div className="container relative grid gap-8 pb-7 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8 lg:pt-12">
        {/* Brand */}
        <Reveal variant="up" className="sm:col-span-2 lg:col-span-1 lg:border-r lg:border-white/10 lg:pr-10">
          <Link to="/" className="group inline-block">
            <span className="block font-heading text-[28px] uppercase leading-none tracking-[0.14em] text-white transition-colors duration-500 group-hover:text-champagne">
              {SITE.name}
            </span>
            <span className="mt-2 block text-[10px] uppercase tracking-[0.4em] text-accent">{SITE.tagline}</span>
          </Link>
          <p className="mt-4 max-w-xs leading-relaxed text-white/60">
            <span className="text-white/80">{SITE.sisterBrand.name}, our sister brand.</span> {SITE.sisterBrand.text}{' '}
            <a href={SITE.sisterBrand.url} target="_blank" rel="noreferrer" className="text-accent transition-colors hover:text-champagne">
              Visit {SITE.sisterBrand.name}
            </a>
          </p>

          <ul className="mt-5 flex gap-2.5">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-noir hover:shadow-[0_10px_30px_-8px_rgba(184,151,90,0.7)]"
                >
                  <Icon name={s.label.toLowerCase()} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Link columns */}
        {FOOTER_NAV.map((col, i) => (
          <Reveal key={col.title} variant="up" delay={100 + i * 100}>
            <h4 className="font-body text-[11px] font-medium uppercase tracking-[0.3em] text-accent">{col.title}</h4>
            <ul className="mt-4 space-y-1.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  {/* Rows without a link (store hours) are plain text */}
                  {!link.to ? (
                    <span className="text-white/70">{link.label}</span>
                  ) : (
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-0 text-white/70 transition-all duration-300 hover:gap-2 hover:text-champagne"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      {/* Contact strip */}
      <div className="container relative">
        <Reveal variant="fade" delay={200} className="grid items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 sm:grid-cols-3 sm:px-5 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {contacts.map((c) => (
            <div key={c.icon} className="group flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/30 text-accent transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-noir">
                <Icon name={c.icon} size={15} />
              </span>
              {c.href ? (
                <a href={c.href} className="text-white/80 transition-colors hover:text-champagne">
                  {c.label}
                </a>
              ) : (
                <span className="text-white/80">{c.label}</span>
              )}
            </div>
          ))}
          {/* Certification badges */}
          <div className="flex gap-3 sm:col-span-3 sm:justify-center lg:col-span-1">
            <Seal id="kp" ring="Kimberley Process • Conflict Free • " label={<>Kimberley<br />Process</>} />
            <Seal id="gia" ring="GIA Certification • Diamonds • " label={<>GIA<br />Certified</>} />
          </div>
        </Reveal>
      </div>

      {/* Bottom bar */}
      <div className="container relative mt-5 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-3.5 text-[13px] text-white/50 sm:flex-row">
        <p>&copy; {year} {SITE.name}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href={SITE.sisterBrand.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-champagne">
            Our sister brand: {SITE.sisterBrand.name}
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
