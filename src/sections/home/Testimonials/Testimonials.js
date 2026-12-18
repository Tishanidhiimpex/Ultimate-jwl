import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import Unfold from '../../../components/motion/Unfold';
import useInView from '../../../components/motion/useInView';
import { TESTIMONIALS } from '../../../data/testimonials';
import { cn } from '../../../utils/helpers';

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .replace('.', '');

function TestimonialCard({ t, index }) {
  const [ref, visible] = useInView({ threshold: 0.25 });

  return (
    <figure ref={ref} className={cn(visible ? 'animate-rise' : 'opacity-0', index !== 1 && 'md:mt-10')} style={{ animationDelay: `${index * 150}ms` }}>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/[0.05] lg:p-10">
        {/* Gold line grows across the top on hover */}
        <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent via-champagne to-transparent transition-transform duration-700 group-hover:scale-x-100" />

        <div className="flex items-start justify-between">
          <span className="font-heading text-[90px] leading-[0.6] text-accent/40 transition-colors duration-500 group-hover:text-accent">“</span>
          <div className="flex gap-0.5 text-accent" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: t.rating }).map((_, s) => (
              <span
                key={s}
                className={visible ? 'animate-rise' : 'opacity-0'}
                style={{ animationDelay: `${index * 150 + 500 + s * 90}ms` }}
              >
                <Icon name="star" size={15} filled />
              </span>
            ))}
          </div>
        </div>

        <blockquote className="mt-7 flex-1 font-heading text-[23px] font-light italic leading-snug text-white/90">{t.text}</blockquote>

        <figcaption className="mt-9 flex items-center gap-4 border-t border-white/10 pt-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/50 bg-black font-heading text-[18px] text-accent">
            {initials(t.name)}
          </span>
          <span className="flex flex-col">
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">{t.name}</span>
            <span className="mt-0.5 text-[13px] text-white/50">
              Purchased <span className="text-accent">{t.product}</span>
            </span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <Unfold className="relative overflow-hidden bg-noir-50 py-20 lg:py-28">
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 select-none font-heading text-[40vw] leading-[0.8] lg:text-[28vw]"
      >
        “
      </span>

      <div className="container relative">
        <div className="mb-16 text-center lg:mb-20">
          <Reveal variant="fade" className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            Kind Words
            <span className="h-px w-10 bg-accent" />
          </Reveal>
          <SplitText
            as="h2"
            className="mt-5 text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]"
            parts={['What Our ', { t: 'Customers', c: 'italic text-gold-shimmer' }, ' Say']}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </Unfold>
  );
}
