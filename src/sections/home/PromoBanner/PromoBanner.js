import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import useInView from '../../../components/motion/useInView';
import useScrollFx, { clamp01 } from '../../../components/motion/useScrollFx';
import { cn } from '../../../utils/helpers';
import { HOME_PHOTOS } from '../../../data/photos';

const STEPS = [
  { title: 'Share Your Vision', text: 'Bring a sketch, a photo or simply an idea. We listen first.' },
  { title: 'See It Take Shape', text: 'Approve detailed 3D renders before our jewelers hand-finish it.' },
  { title: 'Wear It Forever', text: 'Crafted once, exclusively for you, and certified for life.' },
];

const CONSULTATIONS = [
  {
    tag: 'In Person',
    title: 'Visit Our Showroom',
    text: "See diamonds up close at our 47th Street showroom, in the heart of New York's Diamond District.",
    cta: 'Visit In-Store',
    to: '/book-an-appointment?meeting=in-person',
    image: HOME_PHOTOS['consult-store'][0],
  },
  {
    tag: 'Online',
    title: 'Consult From Home',
    text: 'A live video call with a diamond specialist. Every stone under the loupe, wherever you are.',
    cta: 'Book a Call',
    to: '/book-an-appointment?meeting=virtual',
    image: HOME_PHOTOS['consult-virtual'][0],
  },
];

// Vertical timeline: the gold line fills as the page scrolls and lights up each step it reaches
function Timeline() {
  const ref = useScrollFx((el, rect, vh) => {
    const p = clamp01((vh * 0.75 - rect.top) / rect.height);
    el.style.setProperty('--fill', p);
    el.querySelectorAll('[data-step]').forEach((step, i) => {
      step.dataset.on = String(p >= (i + 0.2) / STEPS.length);
    });
  });

  return (
    <ol ref={ref} className="relative mt-12 space-y-10 pl-20" style={{ '--fill': 1 }}>
      <span className="absolute bottom-6 left-[27px] top-6 w-px bg-white/10">
        <span className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-champagne to-accent" style={{ transform: 'scaleY(var(--fill))' }} />
      </span>
      {STEPS.map((step, i) => (
        <li key={step.title} data-step className="group relative transition-opacity duration-500 data-[on=false]:opacity-40">
          <span className="absolute -left-20 top-0 grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-noir transition-all duration-500 group-data-[on=true]:border-accent group-data-[on=true]:shadow-[0_0_30px_-6px_rgba(184,151,90,0.7)]">
            <span className="font-heading text-[22px] text-white/50 transition-colors duration-500 group-data-[on=true]:text-champagne">{String(i + 1).padStart(2, '0')}</span>
          </span>
          <h3 className="pt-1 font-heading text-[26px] font-light leading-tight text-white transition-transform duration-500 group-data-[on=false]:translate-x-2">{step.title}</h3>
          <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/55">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

// Tall photo panel: the hovered one widens and reveals its text, the other narrows
function Panel({ item, index, active, onActivate, visible }) {
  return (
    <Link
      to={item.to}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        'group relative h-[420px] overflow-hidden rounded-[28px] transition-[flex-grow,opacity,transform] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] md:h-auto',
        active ? 'md:flex-[1.7]' : 'md:flex-1',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      )}
      style={{ transitionDelay: visible ? `0ms, ${index * 200}ms, ${index * 200}ms` : '0ms' }}
    >
      <img
        src={item.image}
        alt=""
        loading="lazy"
        className={cn('absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out', active ? 'scale-105 grayscale-0' : 'scale-100 md:grayscale-[60%]')}
      />
      <div className={cn('absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 transition-opacity duration-700', active ? 'opacity-90' : 'opacity-100')} />

      {/* Tag chip */}
      <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-md">
        {item.tag}
      </span>

      {/* Big index number */}
      <span className="text-outline-gold absolute right-5 top-2 font-heading text-[80px] leading-none opacity-70">{String(index + 1).padStart(2, '0')}</span>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <h3 className="font-heading text-[28px] font-light leading-tight text-white md:text-[34px]">{item.title}</h3>
        <div className={cn('grid transition-all duration-700 ease-out', active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-100 md:grid-rows-[0fr] md:opacity-0')}>
          <div className="overflow-hidden">
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/70">{item.text}</p>
            <span className="mt-6 inline-flex items-center gap-3 rounded-full bg-accent py-2 pl-5 pr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-noir transition-colors duration-300 hover:bg-champagne">
              {item.cta}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-noir text-champagne">
                <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function PromoBanner() {
  const [ref, visible] = useInView({ threshold: 0.2 });
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Soft gold glow behind the panels */}
      <span className="pointer-events-none absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-accent/10 blur-[120px]" />

      <div ref={ref} className="relative mx-auto grid w-full max-w-[1600px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <span className={cn('text-[11px] font-medium uppercase tracking-[0.35em] text-accent transition-opacity duration-700', visible ? 'opacity-100' : 'opacity-0')}>Bespoke · By Appointment</span>
          <h2 className="mt-4 font-heading text-[40px] font-light leading-[1.05] text-white md:text-[56px]">
            <span className="block overflow-hidden">
              <span className={cn('block transition-transform duration-1000 ease-out', visible ? 'translate-y-0' : 'translate-y-full')}>Made Once.</span>
            </span>
            <span className="block overflow-hidden">
              <em className={cn('text-gold-shimmer block transition-transform delay-150 duration-1000 ease-out', visible ? 'translate-y-0' : 'translate-y-full')}>Made Yours.</em>
            </span>
          </h2>
          <p className={cn('mt-5 max-w-md text-[15px] leading-relaxed text-white/60 transition-all delay-300 duration-700', visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}>
            Tell us what you have in mind. We design, craft and finish a single, timeless piece around it.
          </p>

          <Timeline />

          <Link
            to="/book-an-appointment"
            className="group mt-12 inline-flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-champagne"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/60 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-accent group-hover:text-noir">
              <Icon name="arrowRight" size={16} />
            </span>
            Start Your Design
          </Link>
        </div>

        <div className="flex flex-col gap-5 md:h-[600px] md:flex-row lg:col-span-7 lg:self-center">
          {CONSULTATIONS.map((item, i) => (
            <Panel key={item.title} item={item} index={i} active={active === i} onActivate={() => setActive(i)} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
