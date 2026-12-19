import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/common/Icon/Icon';
import { TESTIMONIALS } from '../../../data/testimonials';
import { cn, jewelryImage } from '../../../utils/helpers';

const PROMISES = [
  {
    title: 'Certified & Transparent',
    text: 'Every diamond comes with an independent grading report, and we will happily walk you through it so you know exactly what you are buying.',
    photo: '1589674781759-c21c37956a44',
    link: { label: 'Our Diamonds', to: '/about' },
  },
  {
    title: 'Care For Life',
    text: 'Resizing, cleaning, polishing and repairs are handled by our own jewelers, quickly and carefully, for as long as you own your piece.',
    photo: '1584302179602-e4c3d3fd629d',
    link: { label: 'Lifetime Warranty', to: '/contact' },
  },
  {
    title: 'Your Moment, Planned',
    text: 'Planning a proposal or a surprise? Tell us your idea and our specialists will help with the ring, the timing and every little detail.',
    photo: '1460978812857-470ed1c77af0',
    link: { label: 'Book an Appointment', to: '/book-an-appointment' },
  },
];

const MOMENTS = [
  { photo: '1529634597503-139d3726fed5', label: 'Forever starts here', to: '/shop/engagement-rings' },
  { photo: '1583939003579-730e3918a45a', label: 'The big day', to: '/shop/wedding-bands' },
  { photo: '1606800052052-a08af7148866', label: 'Golden vows', to: '/shop/wedding-bands' },
  { photo: '1610173826608-bd1f53a52db1', label: 'A celebration to remember', to: '/shop/necklaces' },
  { photo: '1515934751635-c81c6bc9a2d8', label: 'Two rings, one promise', to: '/shop/wedding-bands' },
];

const REVIEWS_SHOWN = 4;

const Stars = ({ value, size = 15 }) => (
  <span className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Icon key={n} name="star" size={size} filled={n <= Math.round(value)} className={n <= Math.round(value) ? 'text-accent' : 'text-white/25'} />
    ))}
  </span>
);

const initials = (name) =>
  name
    .split(/\s|&/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .replace('.', '')
    .slice(0, 2);

const SectionTitle = ({ eyebrow, children, light }) => (
  <div className="mb-10 text-center lg:mb-12">
    <span className={cn('inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em]', light ? 'text-accent' : 'text-accent')}>
      <span className="h-px w-10 bg-accent" />
      {eyebrow}
      <span className="h-px w-10 bg-accent" />
    </span>
    <h2 className={cn('mt-4 text-[36px] leading-[1.1] md:text-[46px]', light && 'text-white')}>{children}</h2>
  </div>
);

function Promises() {
  return (
    <section className="bg-noir-100 py-14 lg:py-20">
      <div className="container">
        <SectionTitle eyebrow="Why Shop With Us">
          The Ultimate <em className="text-accent">Promise</em>
        </SectionTitle>

        <div className="grid gap-6 md:grid-cols-3">
          {PROMISES.map((item, i) => (
            <article
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-noir-50 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-deep"
            >
              {/* Badge sits outside the cropped photo box so it is never cut */}
              <div className="relative">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={jewelryImage(item.photo, 700, 440)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="absolute bottom-0 left-7 z-10 grid h-12 w-12 translate-y-1/2 place-items-center rounded-full bg-noir-100 font-heading text-[18px] italic text-accent ring-4 ring-noir">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-7 pb-7 pt-10">
                <h3 className="text-[25px]">{item.title}</h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-white/55">{item.text}</p>
                <Link
                  to={item.link.to}
                  className="mt-6 inline-flex items-center gap-2 self-start border-b border-white/20 pb-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-accent hover:text-accent"
                >
                  {item.link.label}
                  <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const [showAll, setShowAll] = useState(false);
  const total = TESTIMONIALS.length;
  const average = TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / total;
  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: TESTIMONIALS.filter((t) => t.rating === stars).length,
  }));
  const reviews = showAll ? TESTIMONIALS : TESTIMONIALS.slice(0, REVIEWS_SHOWN);

  return (
    <section className="py-14 lg:py-20">
      <div className="container">
        <SectionTitle eyebrow="Reviews">
          Loved By Our <em className="text-accent">Clients</em>
        </SectionTitle>

        <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
          {/* Rating summary */}
          <div className="rounded-2xl bg-noir-100 p-8 text-white lg:sticky lg:top-[100px]">
            <div className="flex items-end gap-4">
              <span className="font-heading text-[72px] leading-none text-accent">{average.toFixed(1)}</span>
              <div className="pb-2">
                <Stars value={average} size={17} />
                <p className="mt-1.5 text-[13px] text-white/60">
                  Based on {total} reviews
                </p>
              </div>
            </div>

            <ul className="mt-8 space-y-3">
              {breakdown.map((row) => (
                <li key={row.stars} className="flex items-center gap-3 text-[13px]">
                  <span className="flex w-8 items-center gap-1 text-white/80">
                    {row.stars}
                    <Icon name="star" size={12} filled className="text-accent" />
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${(row.count / total) * 100}%` }} />
                  </span>
                  <span className="w-5 text-right text-white/60">{row.count}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="mt-8 flex items-center justify-center gap-2 rounded-full border border-white/25 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-accent hover:bg-accent"
            >
              Write a Review
            </Link>
          </div>

          {/* Review cards */}
          <div>
            <div className="grid gap-5 sm:grid-cols-2">
              {reviews.map((t) => (
                <figure key={t.id} className="flex flex-col rounded-2xl border border-white/10 p-7 transition-colors hover:border-accent/50">
                  <div className="flex items-center justify-between">
                    <span className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Icon key={n} name="star" size={14} filled={n <= t.rating} className={n <= t.rating ? 'text-accent' : 'text-white/15'} />
                      ))}
                    </span>
                    <span className="text-[12px] text-white/55">{t.date}</span>
                  </div>
                  <blockquote className="mt-4 flex-1 font-heading text-[20px] leading-snug text-white">“{t.text}”</blockquote>
                  <p className="mt-4 flex items-center gap-1.5 text-[13px] text-accent">
                    <Icon name="check" size={14} strokeWidth="2" />
                    I would recommend this to a friend
                  </p>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-noir-100 font-heading text-[16px] text-white">
                      {initials(t.name)}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">{t.name}</span>
                      <span className="text-[12px] text-white/55">{t.product}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {total > REVIEWS_SHOWN && (
              <button
                onClick={() => setShowAll((v) => !v)}
                className="mx-auto mt-8 flex items-center gap-2 rounded-full border border-white/40 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-accent hover:text-noir hover:border-accent"
              >
                {showAll ? 'Show Less' : `Show All ${total} Reviews`}
                <Icon name="chevronDown" size={14} className={cn('transition-transform', showAll && 'rotate-180')} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Moments() {
  return (
    <section className="pb-14 lg:pb-20">
      <div className="container">
        <SectionTitle eyebrow="Moments That Sparkle">
          Worn For Life's <em className="text-accent">Big Days</em>
        </SectionTitle>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:h-[440px] md:grid-rows-2 md:gap-4 lg:h-[520px]">
          {MOMENTS.map((m, i) => (
            <Link
              key={m.photo}
              to={m.to}
              className={cn(
                'group relative overflow-hidden rounded-2xl',
                i === 0 ? 'col-span-2 aspect-square md:row-span-2 md:aspect-auto' : 'aspect-square md:aspect-auto'
              )}
            >
              <img
                src={jewelryImage(m.photo, i === 0 ? 900 : 500, i === 0 ? 900 : 500)}
                alt={m.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-5 bottom-5 translate-y-3 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className={cn('font-heading leading-snug', i === 0 ? 'text-[28px]' : 'text-[19px]')}>{m.label}</p>
                <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Shop the look <Icon name="arrowRight" size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Bottom of every shop page: our promise, customer reviews and a photo mosaic
export default function ShopStories() {
  return (
    <>
      <Promises />
      <Reviews />
      <Moments />
    </>
  );
}
