import { useState } from 'react';
import Icon from '../../../components/common/Icon/Icon';
import { jewelryImage } from '../../../utils/helpers';

const NEWSLETTER_IMAGE = jewelryImage('1599643478518-a784e5dc4c8f', 900, 800);
const PERKS = ['Early access to new collections', 'Private event invitations', 'Members-only offers'];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to newsletter service / API
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-14 lg:py-20">
      <div className="container">
        <div className="group grid overflow-hidden rounded-3xl bg-primary lg:grid-cols-[1fr_1.15fr]">
          {/* Photo */}
          <div className="relative h-60 overflow-hidden sm:h-72 lg:h-auto">
            <img
              src={NEWSLETTER_IMAGE}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent lg:bg-gradient-to-l lg:from-primary/50" />
          </div>

          {/* Content */}
          <div className="relative px-7 py-12 text-white md:px-12 lg:px-16 lg:py-16">
            <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Newsletter
            </span>
            <h2 className="mt-4 text-[36px] leading-[1.1] text-white md:text-[48px]">
              Join Our <em className="text-accent">Inner Circle</em>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/70">
              Be the first to know about new collections, private events and exclusive offers.
            </p>

            <ul className="mt-6 space-y-2.5">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-[14px] text-white/85">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/20 text-accent">
                    <Icon name="check" size={12} strokeWidth="2.5" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>

            {submitted ? (
              <p className="mt-9 flex items-center gap-3 rounded-full border border-accent/50 bg-accent/10 px-6 py-4 text-accent">
                <Icon name="check" size={18} strokeWidth="2" />
                Thank you for subscribing! Watch your inbox.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:border sm:border-white/20 sm:bg-white/5 sm:p-1.5 sm:focus-within:border-accent"
              >
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <span className="hidden pl-4 text-white/50 sm:block">
                  <Icon name="mail" size={18} />
                </span>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-white outline-none placeholder:text-white/50 focus:border-accent sm:border-0 sm:bg-transparent sm:px-3 sm:py-2"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-accent-dark"
                >
                  Subscribe
                  <Icon name="arrowRight" size={15} />
                </button>
              </form>
            )}
            <p className="mt-4 text-[12px] text-white/45">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
