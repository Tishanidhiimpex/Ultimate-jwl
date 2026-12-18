import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import { RING_STYLES } from '../../../data/categories';
import { cn, jewelryImage } from '../../../utils/helpers';

export default function ShopByStyle() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-primary py-14 text-white lg:py-20">
      {/* Soft spotlight behind the row */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div ref={ref} className="container relative">
        <div className={cn('mb-12 text-center transition-opacity duration-1000 lg:mb-14', visible ? 'opacity-100' : 'opacity-0')}>
          <span className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-10 bg-accent" />
            Engagement
            <span className="h-px w-10 bg-accent" />
          </span>
          <h2 className="mt-4 text-[38px] leading-[1.1] text-white md:text-[50px]">
            Shop By Ring <em className="text-accent">Style</em>
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
          {RING_STYLES.map((style, i) => (
            <li
              key={style.name}
              className={visible ? 'animate-fade-up-slow' : 'opacity-0'}
              style={{ animationDelay: `${i * 110}ms`, animationFillMode: 'backwards' }}
            >
              <Link to={`/ring-styles/${style.slug}`} className="group flex flex-col items-center text-center">
                {/* Round photo with a gold ring that tightens on hover */}
                <span className="relative block w-full max-w-[180px]">
                  <span className="absolute -inset-2 rounded-full border border-accent/0 transition-all duration-500 group-hover:-inset-1.5 group-hover:border-accent/80" />
                  <span className="block aspect-square overflow-hidden rounded-full border border-white/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]">
                    <img
                      src={jewelryImage(style.photo, 400, 400)}
                      alt={`${style.name} ring`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </span>
                </span>

                <span className="mt-6 font-heading text-[23px] text-white transition-colors group-hover:text-accent">
                  {style.name}
                </span>
                <span className="mt-1 text-[13px] text-white/50">{style.text}</span>
                <span className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-1">
                  Explore <Icon name="arrowRight" size={13} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
