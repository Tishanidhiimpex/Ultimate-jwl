import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/common/Icon/Icon';
import { TESTIMONIALS } from '../../../data/testimonials';
import { cn } from '../../../utils/helpers';

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .replace('.', '');

export default function Testimonials() {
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
    <section className="bg-soft py-14 lg:py-20">
      <div ref={ref} className="container">
        {/* Heading */}
        <div className={cn('mb-10 text-center transition-opacity duration-1000 lg:mb-14', visible ? 'opacity-100' : 'opacity-0')}>
          <span className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent-dark">
            <span className="h-px w-10 bg-accent" />
            Kind Words
            <span className="h-px w-10 bg-accent" />
          </span>
          <h2 className="mt-4 text-[38px] leading-[1.1] md:text-[50px]">
            What Our <em className="text-accent-dark">Customers</em> Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <figure
              key={t.id}
              className={cn(
                'group relative flex flex-col rounded-2xl border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-soft lg:p-9',
                visible ? 'animate-fade-up-slow' : 'opacity-0'
              )}
              style={{ animationDelay: `${150 + i * 120}ms`, animationFillMode: 'backwards' }}
            >
              <div className="flex items-start justify-between">
                <span className="font-heading text-[80px] leading-[0.6] text-accent/40 transition-colors duration-500 group-hover:text-accent">
                  “
                </span>
                <div className="flex gap-0.5 text-accent" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Icon key={s} name="star" size={15} filled />
                  ))}
                </div>
              </div>

              <blockquote className="mt-6 flex-1 font-heading text-[22px] leading-snug text-primary">{t.text}</blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary font-heading text-[18px] text-accent">
                  {initials(t.name)}
                </span>
                <span className="flex flex-col">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">{t.name}</span>
                  <span className="mt-0.5 text-[13px] text-muted">
                    Purchased <span className="text-accent-dark">{t.product}</span>
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
