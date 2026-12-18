import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';

const FEATURES = [
  { icon: 'diamond', title: 'Certified Diamonds', text: 'Every stone graded by independent gemological labs and shipped with its certificate.' },
  { icon: 'shield', title: 'Lifetime Warranty', text: 'Complimentary cleaning, inspection and repairs for as long as you own your piece.' },
  { icon: 'truck', title: 'Free Insured Shipping', text: 'Fully insured, discreetly packaged delivery right to your door.' },
  { icon: 'refresh', title: '30-Day Returns', text: 'Not perfect? Return or exchange within 30 days, no questions asked.' },
];

// Cards light up with a soft gold glow that follows the cursor
const trackCursor = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function WhyChooseUs() {
  return (
    <section className="relative border-t border-white/10 py-20 lg:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_1.6fr] lg:gap-16">
        {/* Intro, vertically centred beside the cards */}
        <div>
          <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-12 bg-accent" />
            Our Promise
          </Reveal>
          <SplitText
            as="h2"
            className="mt-6 text-[clamp(48px,6vw,84px)] font-light leading-[1]"
            parts={['Why ', { t: 'Choose', c: 'italic text-gold-shimmer' }, ' Us']}
          />
          <Reveal as="p" variant="blur" delay={250} className="mt-7 max-w-md border-l border-accent/50 pl-5 text-[16px] leading-relaxed text-white/60">
            Every piece is crafted with care, backed by our guarantees and delivered with the attention a lifetime moment
            deserves.
          </Reveal>
          <Reveal variant="up" delay={400}>
            <Link to="/book-an-appointment" className="group mt-10 inline-flex items-center gap-5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white">
              <span className="border-b border-white/30 pb-1 transition-colors group-hover:border-accent group-hover:text-champagne">
                Book an Appointment
              </span>
              <span className="grid h-14 w-14 place-items-center rounded-full border border-white/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-accent group-hover:bg-accent group-hover:text-noir">
                <Icon name="arrowRight" size={18} />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Feature cards: even 2 x 2 grid, cursor glow */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {FEATURES.map((f, i) => (
            // Gentle stagger: left column sits a little higher, right column a little lower
            <Reveal
              key={f.title}
              variant={i % 2 ? 'right' : 'left'}
              delay={i * 120}
              className={i % 2 ? 'relative sm:top-6' : 'relative sm:-top-6'}
            >
              <div
                onMouseMove={trackCursor}
                className="spotlight group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-noir-50 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 lg:p-9"
              >
                <span className="text-outline absolute -right-2 -top-4 font-heading text-[110px] italic leading-none transition-all duration-700 group-hover:[-webkit-text-stroke:1px_rgba(184,151,90,0.45)]">
                  0{i + 1}
                </span>
                <span className="relative grid h-16 w-16 place-items-center rounded-full border border-accent/40 bg-black text-accent transition-all duration-700 group-hover:rotate-[360deg] group-hover:border-accent group-hover:bg-accent group-hover:text-noir">
                  <Icon name={f.icon} size={26} />
                </span>
                <h3 className="relative mt-8 text-[26px] font-normal text-white">{f.title}</h3>
                <span className="relative mt-3 block h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" />
                <p className="relative mt-4 text-[14px] leading-relaxed text-white/55 transition-colors duration-500 group-hover:text-white/75">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
