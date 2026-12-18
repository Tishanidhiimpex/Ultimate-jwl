import { useEffect, useRef, useState } from 'react';
import Button from '../../../components/common/Button/Button';
import { jewelryImage } from '../../../utils/helpers';

// Unsplash photo (free to use): couple's hands wearing wedding rings.
const HERO_IMAGE = jewelryImage('1529634597503-139d3726fed5', 1920, 1100);

export default function Hero() {
  const heroRef = useRef(null);
  const [height, setHeight] = useState(null);

  // Fill exactly the rest of the screen below the announcement bar + header,
  // whatever the screen size (re-measured on resize).
  useEffect(() => {
    const fit = () => {
      const el = heroRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      setHeight(Math.max(window.innerHeight - top, 480));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <section
      ref={heroRef}
      style={height ? { minHeight: height } : undefined}
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-primary text-white"
    >
      {/* Fixed background: the photo stays in place while the content scrolls over it.
          Phones (esp. iOS) don't support fixed backgrounds, so it scrolls normally there. */}
      <div
        role="img"
        aria-label="Couple's hands with wedding rings"
        className="absolute inset-0 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      {/* Soft dark tint on the left only, so the text reads clearly and the photo stays bright */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

      <div className="container relative">
        <span className="eyebrow tracking-wide4">The Bridal Collection</span>
        <h1 className="mb-5 mt-4 max-w-xl text-[clamp(40px,6vw,72px)] font-semibold text-white">
          A Promise Made To Last Forever
        </h1>
        <p className="max-w-md text-[17px] text-white/90">
          Certified diamonds and handcrafted rings, chosen with care for the moments that matter most.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button to="/shop/engagement-rings" variant="accent">Shop Engagement</Button>
          <Button to="/contact" variant="light">Book an Appointment</Button>
        </div>
      </div>
    </section>
  );
}
