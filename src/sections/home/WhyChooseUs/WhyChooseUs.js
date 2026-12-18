import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import { cn } from '../../../utils/helpers';

const FEATURES = [
  { icon: 'diamond', title: 'Certified Diamonds', text: 'Every stone graded by independent gemological labs and shipped with its certificate.' },
  { icon: 'shield', title: 'Lifetime Warranty', text: 'Complimentary cleaning, inspection and repairs for as long as you own your piece.' },
  { icon: 'truck', title: 'Free Insured Shipping', text: 'Fully insured, discreetly packaged delivery right to your door.' },
  { icon: 'refresh', title: '30-Day Returns', text: 'Not perfect? Return or exchange within 30 days, no questions asked.' },
];

export default function WhyChooseUs() {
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
    <section className="py-14 lg:py-20">
      <div ref={ref} className="container grid items-center gap-10 lg:grid-cols-[1.1fr_1.6fr] lg:gap-16">
        {/* Intro */}
        <div className={cn('transition-opacity duration-1000', visible ? 'opacity-100' : 'opacity-0')}>
          <span className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.25em] text-accent-dark">
            <span className="h-px w-12 bg-accent" />
            Our Promise
          </span>
          <h2 className="mt-5 text-[46px] leading-[1.05] md:text-[64px]">
            Why <em className="text-accent-dark">Choose</em> Us
          </h2>
          <p className="mt-6 max-w-md border-l-2 border-accent/50 pl-5 text-[17px] leading-relaxed text-muted">
            Every piece is crafted with care, backed by our guarantees and delivered with the attention a lifetime
            moment deserves.
          </p>
          <Link
            to="/contact"
            className="group mt-10 inline-flex items-center gap-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary"
          >
            <span className="border-b border-primary/30 pb-1 transition-colors group-hover:border-accent">
              Book an Appointment
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-primary/30 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
              <Icon name="arrowRight" size={18} />
            </span>
          </Link>
        </div>

        {/* Feature cards: navy fill on hover */}
        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={cn(
                'group relative overflow-hidden rounded-2xl border border-line bg-soft p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:shadow-soft',
                visible ? 'animate-fade-up-slow' : 'opacity-0'
              )}
              style={{ animationDelay: `${150 + i * 120}ms`, animationFillMode: 'backwards' }}
            >
              <span className="absolute right-6 top-5 font-heading text-[44px] italic leading-none text-primary/10 transition-colors duration-500 group-hover:text-white/10">
                0{i + 1}
              </span>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-accent-dark shadow-sm transition-all duration-500 group-hover:bg-accent group-hover:text-white">
                <Icon name={f.icon} size={24} />
              </span>
              <h3 className="mt-6 text-[24px] transition-colors duration-500 group-hover:text-white">{f.title}</h3>
              <span className="mt-3 block h-px w-10 bg-accent transition-all duration-500 group-hover:w-16" />
              <p className="mt-3 text-[14px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
