import Icon from '../../components/common/Icon/Icon';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import useInView from '../../components/motion/useInView';
import { REVIEW_LINKS } from '../../constants/site';
import { cn, jewelryImage } from '../../utils/helpers';

// Couple stories. `photo` is an Unsplash photo id used as a placeholder:
// replace with the couple's own photo (any image URL works in `image`).
export const COUPLES = [
  {
    name: 'Moe M.',
    photo: '1583939003579-730e3918a45a',
    text: 'My husband and I did not know where to start or knew anything about diamonds or engagement rings- we were completely clueless. We live in Houston, Texas and visited a numerous amount of jewelry stores but always left not satisfied. Every time I look at my ring, I have this huge smile on my face. Thank you for making my dream come true Ultimate Diamond!',
  },
  {
    name: 'Rojas E.',
    photo: '1529634597503-139d3726fed5',
    text: 'Experience meets professionalism. Above and beyond for their clients! My fiancé purchased my beautiful radiant cut diamond and setting here! Every single question answered timely and in depth! I am IN LOVE with my ring!',
  },
  {
    name: 'DaQuan B.',
    photo: '1606800052052-a08af7148866',
    text: 'I would really like to thank Ultimate Diamond for helping me make a huge decision to change my life. The Ultimate Diamond family, thank you so much, I appreciate everything. I have been recommending people to shop with them.',
  },
  {
    name: 'Nick G.',
    photo: '1515934751635-c81c6bc9a2d8',
    text: 'Great experience, very comfortable and easy. I would highly recommend. Ultimate also gives you GIA documentations for the diamonds purchased along with an appraisal.',
  },
  {
    name: 'Alison C.',
    photo: '1610173826608-bd1f53a52db1',
    text: "Ultimate created the most beautiful ring and made us so happy. We can't wait to come see Gem for our bands and any future jewelry need!!! Ultimate Diamond is the best!!!!!",
  },
  {
    name: 'May M.',
    photo: '1589674781759-c21c37956a44',
    text: 'My fiancé and I are tough customers and have been ring shopping in the diamond district for months!! Then we were recommended by a friend to check Ultimate Diamond. Thank you Ultimate Diamond for creating the PERFECT diamond engagement ring!',
  },
];

const RATINGS = [
  { name: 'Yelp', score: '5★' },
  { name: 'Google', score: '5★' },
  { name: 'BBB', score: 'A+' },
];

const HERO_BACK = jewelryImage('1460978812857-470ed1c77af0', 700, 860);
const HERO_FRONT = jewelryImage('1584302179602-e4c3d3fd629d', 700, 860);

function Stars({ show, delay = 0 }) {
  return (
    <span className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, s) => (
        <span
          key={s}
          className={cn('transition-all duration-500 ease-out', show ? 'scale-100 opacity-100' : 'scale-50 opacity-0')}
          style={{ transitionDelay: `${delay + s * 90}ms` }}
        >
          <Icon name="star" size={14} filled />
        </span>
      ))}
    </span>
  );
}

export function TestimonialsHero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-accent/10 blur-[140px]" />
      <div className="container relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal variant="fade" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            Ultimate Couples
          </Reveal>
          <SplitText as="h1" delay={200} className="mt-5 text-[clamp(52px,7vw,104px)] font-light italic leading-[0.95]" parts={[{ t: 'Testimonials', c: 'text-gold-shimmer' }]} />
          <Reveal as="p" variant="blur" delay={600} className="mt-8 max-w-md text-[17px] leading-relaxed text-white/70">
            With 5-star reviews on <a href={REVIEW_LINKS.Yelp} className="text-white underline decoration-accent/50 underline-offset-4 transition-colors hover:text-champagne hover:decoration-accent">Yelp</a>, 5-star reviews on <a href={REVIEW_LINKS.Google} className="text-white underline decoration-accent/50 underline-offset-4 transition-colors hover:text-champagne hover:decoration-accent">Google</a>, and an A+ rating on{' '}
            <a href={REVIEW_LINKS.BBB} className="text-white underline decoration-accent/50 underline-offset-4 transition-colors hover:text-champagne hover:decoration-accent">Better Business Bureau</a>, our clients choose us with confidence.
          </Reveal>

          <ul className="mt-10 flex flex-wrap gap-3">
            {RATINGS.map((r, i) => (
              <Reveal as="li" key={r.name} variant="up" delay={800 + i * 120}>
                <a
                  href={REVIEW_LINKS[r.name]}
                  aria-label={`Read our reviews on ${r.name}`}
                  className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-2 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/10 hover:shadow-[0_12px_30px_-12px_rgba(184,151,90,0.6)]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-accent font-heading text-[14px] text-noir transition-transform duration-500 group-hover:rotate-[360deg]">{r.score}</span>
                  <span className="text-[12px] uppercase tracking-[0.2em] text-white/75 transition-colors group-hover:text-champagne">{r.name}</span>
                  {/* Arrow: shows it opens the review site */}
                  <Icon name="arrowRight" size={13} className="-rotate-45 text-accent/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Overlapping photos */}
        <div className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[540px]">
          <div className="absolute right-0 top-0 h-[78%] w-[60%]">
            <Reveal variant="scale" delay={300} duration={1400} className="h-full w-full overflow-hidden rounded-2xl">
              <img src={HERO_BACK} alt="Engaged couple" className="h-full w-full object-cover" />
            </Reveal>
          </div>
          <div className="absolute bottom-0 left-0 z-0 h-[78%] w-[60%]">
            <Reveal variant="scale" delay={550} duration={1400} className="h-full w-full overflow-hidden rounded-2xl ring-8 ring-noir">
              <img src={HERO_FRONT} alt="Couple showing an engagement ring" className="h-full w-full object-cover" />
            </Reveal>
            {/* gold frame offset behind the front photo */}
            <span className="pointer-events-none absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-2xl border border-accent/50" />
          </div>

          {/* floating rating badge */}
          <Reveal variant="scale" delay={1300} className="absolute -left-2 top-8 sm:-left-8">
            <div className="rounded-2xl border border-white/10 bg-noir/80 px-5 py-4 shadow-deep backdrop-blur-xl">
              <p className="font-heading text-[34px] leading-none text-champagne">5.0</p>
              <div className="mt-2">
                <Stars show delay={1500} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CoupleCard({ c, index }) {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const col = index % 3;

  return (
    <article
      ref={ref}
      className={cn('group transition-opacity duration-1000 ease-out', inView ? 'opacity-100' : 'opacity-0')}
      style={{ transitionDelay: `${col * 140}ms` }}
    >
      <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-noir-50 p-3 transition-colors duration-500 hover:border-accent/40">
        {/* Photo: stays still */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black">
          <img
            src={jewelryImage(c.photo, 700, 525)}
            alt={`${c.name} with their ring`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 font-heading text-[70px] leading-[0.5] text-champagne/80">“</span>
        </div>

        <div className="px-4 pb-5 pt-6 md:px-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-heading text-[28px] font-normal leading-none text-white transition-colors group-hover:text-champagne">{c.name}</h3>
            <Stars show={inView} delay={col * 140 + 500} />
          </div>
          <span className="mt-4 block h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" />
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">{c.text}</p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <TestimonialsHero />

      <section className="relative border-t border-white/10 py-20 lg:py-28">
        <div className="container text-center">
          <SplitText as="h2" className="text-[clamp(38px,4.6vw,62px)] font-light leading-[1.05]" parts={['Ultimate ', { t: 'Couples', c: 'italic text-gold-shimmer' }]} />
          <Reveal as="p" variant="blur" delay={200} className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/65">
            Whether it's your engagement ring, push present, or first investment in diamond jewelry, Ultimate is there to support
            every step of your journey.
          </Reveal>
        </div>

        <div className="container mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {COUPLES.map((c, i) => (
            <CoupleCard key={c.name} c={c} index={i} />
          ))}
        </div>

        <Reveal variant="up" className="mt-16 text-center">
          <LuxeButton to="/book-an-appointment">Book an Appointment</LuxeButton>
        </Reveal>
      </section>
    </div>
  );
}
