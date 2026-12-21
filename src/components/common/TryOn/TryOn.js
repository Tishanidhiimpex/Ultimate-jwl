import { useEffect, useRef } from 'react';
import Icon from '../Icon/Icon';

/*
 * Virtual try-on: not open to customers yet. The Try On button on ring pages opens this short
 * "coming soon" note. (The full try-on is kept in git, in the stash "testing try on me".)
 */

// Dark button with a gold gradient border; on hover it glows and a soft shine sweeps across
export const tryOnButtonClass =
  'group relative flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-transparent [background:linear-gradient(#141416,#141416)_padding-box,linear-gradient(110deg,rgba(184,151,90,0.45),#e6cf9c,rgba(184,151,90,0.45))_border-box] text-[12px] font-semibold uppercase tracking-[0.18em] text-champagne transition-all duration-300 hover:text-white hover:shadow-[0_12px_34px_-14px_rgba(184,151,90,0.8)]';

/** "Coming soon" popup for the try-on. */
export default function TryOn({ product, onClose }) {
  const dialog = useRef(null);

  // Modal: focus stays inside, Escape closes, page behind is frozen
  useEffect(() => {
    const d = dialog.current;
    const opener = document.activeElement;
    d.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      d.close();
      document.body.style.overflow = '';
      opener?.focus?.();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="tryon-soon-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto w-[min(460px,92vw)] max-w-none overflow-hidden rounded-3xl border border-white/10 bg-noir p-0 text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative animate-fade-up px-8 pb-9 pt-12 text-center">
        <span aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-accent/20 blur-[80px]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-champagne"
        >
          <Icon name="close" size={16} />
        </button>

        <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
          <Icon name="eye" size={26} strokeWidth="1.4" />
        </span>
        <span className="relative mt-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-accent">Virtual Try-On</span>
        <h2 id="tryon-soon-title" className="relative mt-2 font-heading text-[34px] font-light leading-tight">
          Coming <em className="text-accent">Soon</em>
        </h2>
        <p className="relative mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-white/60">
          Soon you&apos;ll be able to see the {product.name} on your own hand, right here. Until then, our specialists are happy to show it to you in person.
        </p>

        <div className="relative mt-7 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 items-center justify-center rounded-full border border-white/15 px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-accent hover:text-champagne"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
