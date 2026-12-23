// A small gold diamond (or heart) flies from a button to a header icon, e.g. "Add to Bag" → bag.
// The header icon marked data-fly-target="<target>" gives a little shake when it lands.
//   flyTo(event.currentTarget, 'cart', 'diamond')
//   flyTo(event.currentTarget, 'wishlist', 'heart')

const SHAPES = {
  diamond: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
};

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const FLY_LAND = 'fly:land';
export const FLY_START = 'fly:start';

const land = (target) => window.dispatchEvent(new CustomEvent(FLY_LAND, { detail: target }));

export function flyTo(from, target, shape = 'diamond') {
  if (typeof window === 'undefined') return;
  // Bring the header back if it slid away while scrolling, so the icon is there to land on
  window.dispatchEvent(new CustomEvent(FLY_START, { detail: target }));
  const to = document.querySelector(`[data-fly-target="${target}"]`);
  if (!from || !to || reducedMotion() || !from.animate) {
    land(target);
    return;
  }
  const a = from.getBoundingClientRect();
  // The header may still be sliding back in: aim where it will rest (its top at 0 or above)
  const b = to.getBoundingClientRect();
  const header = to.closest('header');
  const shift = header ? Math.max(0, -header.getBoundingClientRect().top) : 0;
  const size = 30;
  const x0 = a.left + a.width / 2;
  const y0 = a.top + a.height / 2;
  const dx = b.left + b.width / 2 - x0;
  const dy = b.top + shift + b.height / 2 - y0;

  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `position:fixed;left:${x0 - size / 2}px;top:${y0 - size / 2}px;width:${size}px;height:${size}px;z-index:120;pointer-events:none;color:#e6cf9c;filter:drop-shadow(0 0 8px rgba(230,207,156,.9)) drop-shadow(0 0 18px rgba(184,151,90,.7));`;
  el.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${shape === 'heart' ? 'currentColor' : 'rgba(230,207,156,.25)'}" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">${SHAPES[shape] || SHAPES.diamond}</svg>`;
  document.body.appendChild(el);

  // Arc: up and out first, then a long glide down onto the icon, shrinking as it goes
  const lift = Math.min(160, 60 + Math.abs(dy) * 0.25);
  const anim = el.animate(
    [
      { transform: 'translate(0, 0) scale(0.4) rotate(0deg)', opacity: 0 },
      { transform: `translate(${dx * 0.12}px, ${-lift}px) scale(1.35) rotate(-18deg)`, opacity: 1, offset: 0.32 },
      { transform: `translate(${dx * 0.6}px, ${dy * 0.55 - lift * 0.6}px) scale(0.9) rotate(10deg)`, opacity: 1, offset: 0.7 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.3) rotate(24deg)`, opacity: 0.85 },
    ],
    { duration: 1000, easing: 'cubic-bezier(0.45, 0, 0.25, 1)', fill: 'forwards' }
  );

  // A few sparks trail behind it
  for (let i = 1; i <= 5; i += 1) {
    setTimeout(() => {
      const r = el.getBoundingClientRect();
      const s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      s.style.cssText = `position:fixed;left:${r.left + r.width / 2 - 3}px;top:${r.top + r.height / 2 - 3}px;width:6px;height:6px;border-radius:9999px;z-index:119;pointer-events:none;background:#f3e2b8;box-shadow:0 0 10px 2px rgba(230,207,156,.8);`;
      document.body.appendChild(s);
      s.animate(
        [
          { transform: 'scale(1)', opacity: 0.9 },
          { transform: `translate(${(Math.random() - 0.5) * 24}px, ${10 + Math.random() * 16}px) scale(0)`, opacity: 0 },
        ],
        { duration: 600, easing: 'ease-out' }
      ).onfinish = () => s.remove();
    }, i * 130);
  }

  anim.onfinish = () => {
    el.remove();
    land(target);
  };
}
