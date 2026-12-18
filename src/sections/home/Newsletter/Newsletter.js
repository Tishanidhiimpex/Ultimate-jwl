import { useState } from 'react';
import Icon from '../../../components/common/Icon/Icon';
import LuxeButton from '../../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../../components/motion/Reveal';
import SplitText from '../../../components/motion/SplitText';
import useScrollFx from '../../../components/motion/useScrollFx';
import { jewelryImage } from '../../../utils/helpers';

const NEWSLETTER_IMAGE = jewelryImage('1599643478518-a784e5dc4c8f', 900, 900);
const PERKS = ['Early access to new collections', 'Private event invitations', 'Members-only offers'];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Slow parallax on the photo
  const imageRef = useScrollFx((el, rect, vh) => {
    const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
    el.style.transform = `translate3d(0, ${offset * -50}px, 0) scale(1.15)`;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to newsletter service / API
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <Reveal variant="scale" duration={1200}>
          {/* A beam of gold light travels around the card's edge */}
          <div className="glow-border rounded-3xl bg-white/10">
            <div className="group grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-noir lg:grid-cols-[1fr_1.15fr]">
              {/* Photo */}
              <div className="relative h-64 overflow-hidden bg-black sm:h-80 lg:h-auto">
                <div ref={imageRef} className="absolute inset-0 will-change-transform" style={{ transform: 'scale(1.15)' }}>
                  <img
                    src={NEWSLETTER_IMAGE}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-noir to-transparent lg:bg-gradient-to-l lg:from-noir lg:via-noir/20" />
              </div>

              {/* Content */}
              <div className="relative px-7 py-14 text-white md:px-12 lg:px-16 lg:py-20">
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" />

                <Reveal variant="fade" className="relative flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
                  <span className="h-px w-10 bg-accent" />
                  Newsletter
                </Reveal>
                <SplitText
                  as="h2"
                  className="relative mt-5 text-[clamp(36px,4vw,54px)] font-light leading-[1.08]"
                  parts={['Join Our ', { t: 'Inner Circle', c: 'italic text-gold-shimmer' }]}
                />
                <Reveal as="p" variant="blur" delay={200} className="relative mt-5 max-w-md leading-relaxed text-white/60">
                  Be the first to know about new collections, private events and exclusive offers.
                </Reveal>

                <ul className="relative mt-7 space-y-3">
                  {PERKS.map((perk, i) => (
                    <Reveal as="li" key={perk} variant="left" delay={300 + i * 110} className="flex items-center gap-3 text-[14px] text-white/80">
                      <span className="grid h-6 w-6 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                        <Icon name="check" size={12} strokeWidth="2.5" />
                      </span>
                      {perk}
                    </Reveal>
                  ))}
                </ul>

                <Reveal variant="up" delay={600} className="relative">
                  {submitted ? (
                    <p className="mt-10 flex animate-fade-up items-center gap-3 rounded-full border border-accent/50 bg-accent/10 px-6 py-4 text-champagne">
                      <Icon name="check" size={18} strokeWidth="2" />
                      Thank you for subscribing! Watch your inbox.
                    </p>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="mt-10 flex flex-col gap-3 transition-colors sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:border sm:border-white/15 sm:bg-white/[0.04] sm:p-1.5 sm:focus-within:border-accent"
                    >
                      <label htmlFor="newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <span className="hidden pl-4 text-white/40 sm:block">
                        <Icon name="mail" size={18} />
                      </span>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-white outline-none placeholder:text-white/40 focus:border-accent sm:border-0 sm:bg-transparent sm:px-3 sm:py-2"
                      />
                      <LuxeButton type="submit" className="px-7 py-3.5">
                        Subscribe
                      </LuxeButton>
                    </form>
                  )}
                  <p className="mt-4 text-[12px] text-white/40">We respect your privacy. Unsubscribe at any time.</p>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
