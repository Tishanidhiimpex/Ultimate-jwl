import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import { cn } from '../../utils/helpers';

// ---------------------------------------------------------------------------
// Content (dropdown options can be edited freely)
// ---------------------------------------------------------------------------
const CONTACT = { phone: '646-366-8018', email: 'concierge@ultimatediamond.com', address: '19 W 47th St, New York, NY 10036' };

const INTERESTS = ['Engagement Rings', 'Wedding Bands', 'Necklaces', 'Earrings', 'Other'];

const SELECTS = {
  meeting: { label: 'Would you like to schedule an appointment to discuss your requirements in person or virtually?', options: ['In person', 'Virtually', 'No preference'] },
  heard: {
    label: 'How did you hear about our diamond company?',
    required: true,
    options: ['Google search', 'Instagram', 'Facebook', 'YouTube', 'Yelp', 'Friend or family', 'Press / TV', 'Other'],
  },
  stage: {
    label: 'What stage are you currently at in your diamond purchase journey?',
    options: ['Just starting to research', 'Comparing options', 'Ready to choose', 'Ready to buy'],
  },
  timeline: {
    label: 'When would you ideally like to have the ring finished?',
    options: ['As soon as possible', 'Within 1 month', 'In 1–3 months', 'In 3–6 months', 'No fixed date'],
  },
  budget: {
    label: 'Do you have a desired budget in mind for your diamond ring?',
    options: ['Under $3,000', '$3,000 – $5,000', '$5,000 – $10,000', '$10,000 – $20,000', '$20,000+', 'Not sure yet'],
  },
};

const STEPS_AFTER = [
  { icon: 'mail', text: "We'll get back to you within 1 business day." },
  { icon: 'calendar', text: 'Pick a time in store or by video call.' },
  { icon: 'diamond', text: 'Meet your specialist for a free, no-pressure consultation.' },
];

// Fields that count toward the progress bar
const TRACKED = ['email', 'firstName', 'lastName', 'phone', 'interests', 'meeting', 'heard', 'stage', 'timeline', 'budget', 'colorClarity', 'shape', 'metal', 'origin', 'questions', 'notes'];

// ---------------------------------------------------------------------------
// Form controls
// ---------------------------------------------------------------------------
const fieldBase =
  'peer w-full border-b border-white/20 bg-transparent pb-3 pt-6 text-[15px] text-white outline-none transition-colors placeholder:text-transparent focus:border-transparent';

function Underline() {
  return <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-gradient-to-r from-accent via-champagne to-accent transition-transform duration-500 peer-focus:scale-x-100" />;
}

// Grow a textarea with its text, starting at one line
const growToFit = (e) => {
  e.target.style.height = 'auto';
  e.target.style.height = `${e.target.scrollHeight}px`;
};

function TextField({ name, label, type = 'text', required, value, onChange, full, textarea }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label className={cn('relative block', full && 'sm:col-span-2')}>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 1 : undefined}
        required={required}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onInput={textarea ? growToFit : undefined}
        placeholder=" "
        className={cn(fieldBase, textarea && 'max-h-60 resize-none overflow-y-auto')}
      />
      <span className="pointer-events-none absolute left-0 top-6 origin-left text-[13px] uppercase tracking-[0.16em] text-white/50 transition-all duration-300 peer-focus:top-0 peer-focus:scale-[0.8] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-[0.8]">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      <Underline />
    </label>
  );
}

// Custom dropdown in the site's style. A hidden input keeps the browser's
// "required" check; when that check fails it opens the menu instead.
function SelectField({ name, value, onChange }) {
  const { label, options, required } = SELECTS[name];
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const all = ['', ...options];

  // Close on a click outside or Escape
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', away);
    document.addEventListener('touchstart', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('touchstart', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const pick = (o) => {
    onChange(name, o);
    setOpen(false);
    ref.current?.querySelector('button')?.focus();
  };

  return (
    <div ref={ref} className="relative sm:col-span-2">
      <span id={`${name}-label`} className="block text-[13px] leading-snug text-white/70">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      <div className="relative mt-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${name}-label`}
          className={cn(
            'flex w-full items-center rounded-xl border bg-white/[0.03] px-4 py-3.5 text-left text-[15px] outline-none transition-colors duration-300 focus-visible:border-accent',
            open ? 'border-accent/60' : 'border-white/15 hover:border-white/30',
            value ? 'text-white' : 'text-white/45'
          )}
        >
          {value || 'Select an option'}
          <Icon name="chevronDown" size={16} className={cn('ml-auto shrink-0 text-accent transition-transform duration-300', open && 'rotate-180')} />
        </button>
        <input
          tabIndex={-1}
          aria-hidden
          name={name}
          required={required}
          value={value}
          onChange={() => {}}
          onInvalid={(e) => {
            e.preventDefault();
            setOpen(true);
            ref.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }}
          className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
        />

        <ul
          data-lenis-prevent
          role="listbox"
          aria-labelledby={`${name}-label`}
          className={cn(
            'absolute inset-x-0 top-full z-30 mt-2 max-h-72 origin-top overflow-y-auto overscroll-contain [scrollbar-color:rgba(184,151,90,0.45)_transparent] [scrollbar-width:thin] rounded-2xl border border-white/10 bg-noir-100/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-300',
            open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-2 scale-95 opacity-0'
          )}
        >
          {all.map((o, i) => {
            const on = o === value;
            return (
              <li key={o || 'none'} role="option" aria-selected={on}>
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => pick(o)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
                    e.preventDefault();
                    const items = e.currentTarget.closest('ul').querySelectorAll('button');
                    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-[14px] outline-none transition-colors duration-200',
                    on ? 'bg-accent/15 text-champagne' : 'hover:bg-white/[0.06] hover:text-white focus-visible:bg-white/[0.06] focus-visible:text-white',
                    !on && (o ? 'text-white/75' : 'text-white/40')
                  )}
                >
                  {o || 'Select an option'}
                  {on && <Icon name="check" size={14} className="text-accent" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function StepCard({ number, title, children, delay = 0 }) {
  return (
    <Reveal variant="up" delay={delay} className="relative focus-within:z-20">
      <fieldset className="rounded-3xl border border-white/10 bg-noir-50 p-6 transition-colors duration-500 focus-within:border-accent/40 md:p-9">
        <legend className="sr-only">{title}</legend>
        <div className="mb-7 flex items-center gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/50 font-heading text-[16px] text-accent">{number}</span>
          <h2 className="font-heading text-[26px] font-light text-white">{title}</h2>
        </div>
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">{children}</div>
      </fieldset>
    </Reveal>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function BookAppointment() {
  // ?meeting=in-person / ?meeting=virtual (from "Visit In-Store" / "Book a Call") pre-selects the meeting type
  const [searchParams] = useSearchParams();
  const meeting = { 'in-person': 'In person', virtual: 'Virtually' }[searchParams.get('meeting')];
  const [form, setForm] = useState({ interests: [], sms: false, ...(meeting && { meeting }) });
  const [sent, setSent] = useState(false);
  const [interestError, setInterestError] = useState(false);
  const formRef = useRef(null);

  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }));
  const toggleInterest = (item) => {
    setInterestError(false);
    setForm((f) => ({ ...f, interests: f.interests.includes(item) ? f.interests.filter((i) => i !== item) : [...f.interests, item] }));
  };

  const filled = TRACKED.filter((k) => (Array.isArray(form[k]) ? form[k].length : (form[k] || '').toString().trim())).length;
  const progress = Math.round((filled / TRACKED.length) * 100);

  const submit = (e) => {
    e.preventDefault();
    if (!form.interests.length) {
      setInterestError(true);
      document.getElementById('interests')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    // TODO: send `form` to your email/CRM service
    setSent(true);
    window.scrollTo({ top: formRef.current.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  };

  return (
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      {/* Heading */}
      <section className="relative overflow-hidden pb-12 pt-20 text-center lg:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
        <div className="container relative">
          <Reveal variant="fade" className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
            <span className="h-px w-10 bg-accent" />
            Contact
            <span className="h-px w-10 bg-accent" />
          </Reveal>
          <SplitText as="h1" delay={150} className="mt-5 text-[clamp(44px,6vw,84px)] font-light leading-[1]" parts={['Book an ', { t: 'Appointment', c: 'italic text-gold-shimmer' }]} />
          <Reveal variant="fade" delay={500} className="mx-auto mt-8 h-px w-40 bg-gradient-to-r from-transparent via-accent to-transparent" />
        </div>
      </section>

      <section className="container grid gap-10 pb-28 lg:grid-cols-[360px_1fr] lg:gap-14">
        {/* ---------- Left: intro, stays in view ---------- */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal variant="left">
            <p className="font-heading text-[26px] font-light leading-snug text-champagne">Thank you for considering Ultimate Diamond!</p>
            <p className="mt-5 text-[15px] leading-relaxed text-white/65">
              To meet with one of our Diamond Specialists for a no-pressure, free consultation, please fill out the form below. We'll get
              back to you within 1 business day.
            </p>

            <ol className="mt-8 space-y-4 border-l border-white/10 pl-6">
              {STEPS_AFTER.map((s, i) => (
                <Reveal as="li" key={s.text} variant="left" delay={300 + i * 150} className="relative">
                  <span className="absolute -left-[37px] top-0 grid h-6 w-6 place-items-center rounded-full border border-accent/50 bg-noir text-accent">
                    <Icon name={s.icon} size={12} />
                  </span>
                  <span className="text-[14px] leading-relaxed text-white/70">{s.text}</span>
                </Reveal>
              ))}
            </ol>

            <div className="mt-10 space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-[14px]">
              <a href={`tel:${CONTACT.phone.replace(/-/g, '')}`} className="flex items-center gap-3 text-white/80 hover:text-champagne">
                <Icon name="phone" size={15} className="text-accent" /> {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-white/80 hover:text-champagne">
                <Icon name="mail" size={15} className="text-accent" /> {CONTACT.email}
              </a>
              <p className="flex items-start gap-3 text-white/60">
                <Icon name="pin" size={15} className="mt-0.5 shrink-0 text-accent" /> {CONTACT.address}
              </p>
            </div>

            {/* Progress */}
            {!sent && (
              <div className="mt-8 hidden lg:block">
                <div className="flex justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                  <span>Your progress</span>
                  <span className="text-champagne">{progress}%</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent to-champagne transition-[width] duration-700 ease-out" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
          </Reveal>
        </aside>

        {/* ---------- Right: the form ---------- */}
        <div ref={formRef}>
          {sent ? (
            <div className="grid min-h-[420px] place-items-center rounded-3xl border border-accent/30 bg-noir-50 p-10 text-center">
              <div>
                <svg viewBox="0 0 52 52" className="mx-auto h-20 w-20" aria-hidden="true">
                  <circle cx="26" cy="26" r="24" fill="none" stroke="#b8975a" strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: 'icon-draw 0.9s ease-out forwards' }} />
                  <path d="M15 27l7 7 15-15" fill="none" stroke="#e6cf9c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: 'icon-draw 0.6s ease-out 0.7s forwards' }} />
                </svg>
                <p className="mt-6 animate-fade-up font-heading text-[34px] font-light text-white">Thank you{form.firstName ? `, ${form.firstName}` : ''}!</p>
                <p className="mx-auto mt-3 max-w-sm text-[15px] text-white/65">Your request has been received. A Diamond Specialist will get back to you within 1 business day.</p>
                <LuxeButton to="/shop" className="mt-8">
                  Browse the Collection
                </LuxeButton>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              {/* mobile progress bar */}
              <div className="sticky top-0 z-20 -mx-6 bg-noir/90 px-6 py-3 backdrop-blur lg:hidden">
                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent to-champagne transition-[width] duration-700" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <StepCard number="1" title="Your details">
                <TextField name="email" label="Your Email" type="email" required value={form.email || ''} onChange={set} full />
                <TextField name="firstName" label="First Name" required value={form.firstName || ''} onChange={set} />
                <TextField name="lastName" label="Last Name" required value={form.lastName || ''} onChange={set} />
                <TextField name="phone" label="Phone Number" type="tel" value={form.phone || ''} onChange={set} full />
              </StepCard>

              <StepCard number="2" title="Your interest" delay={100}>
                <div id="interests" className="sm:col-span-2">
                  <p className="text-[13px] text-white/70">
                    What Are You Interested In?<span className="text-accent"> *</span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {INTERESTS.map((item) => {
                      const on = form.interests.includes(item);
                      return (
                        <button
                          type="button"
                          key={item}
                          onClick={() => toggleInterest(item)}
                          aria-pressed={on}
                          className={cn(
                            'flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] transition-all duration-300',
                            on ? 'border-accent bg-accent text-noir shadow-[0_8px_24px_-10px_rgba(184,151,90,0.8)]' : 'border-white/15 text-white/75 hover:border-accent/50 hover:text-white'
                          )}
                        >
                          <span className={cn('grid h-4 w-4 place-items-center rounded-full border transition-all', on ? 'border-noir bg-noir text-accent' : 'border-white/30')}>
                            {on && <Icon name="check" size={10} strokeWidth="3" />}
                          </span>
                          {item}
                        </button>
                      );
                    })}
                  </div>
                  {interestError && <p className="mt-3 animate-fade-up text-[13px] text-red-400">Please choose at least one option.</p>}
                </div>
                <SelectField name="meeting" value={form.meeting || ''} onChange={set} />
                <SelectField name="heard" value={form.heard || ''} onChange={set} />
                <SelectField name="stage" value={form.stage || ''} onChange={set} />
              </StepCard>

              <StepCard number="3" title="Your ring" delay={100}>
                <SelectField name="timeline" value={form.timeline || ''} onChange={set} />
                <SelectField name="budget" value={form.budget || ''} onChange={set} />
                <p className="-mb-3 text-[13px] text-white/70 sm:col-span-2">Are there any specific details or preferences you have in mind for the diamond ring?</p>
                <TextField name="colorClarity" label="Color / Clarity" value={form.colorClarity || ''} onChange={set} />
                <TextField name="shape" label="Shape" value={form.shape || ''} onChange={set} />
                <TextField name="metal" label="Metal Type" value={form.metal || ''} onChange={set} />
                <TextField name="origin" label="Natural or Lab Grown" value={form.origin || ''} onChange={set} />
              </StepCard>

              <StepCard number="4" title="Anything else" delay={100}>
                <TextField name="questions" label="Specific questions or concerns for your appointment?" value={form.questions || ''} onChange={set} full textarea />
                <TextField name="notes" label="Anything else we should know before scheduling?" value={form.notes || ''} onChange={set} full textarea />

                <div className="sm:col-span-2">
                  <p className="text-[13px] text-white/70">Text messages (optional)</p>
                  <label className="mt-3 flex cursor-pointer gap-3 text-[13px] leading-relaxed text-white/60">
                    <input type="checkbox" checked={form.sms} onChange={(e) => set('sms', e.target.checked)} className="peer sr-only" />
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-white/30 text-transparent transition-all peer-checked:border-accent peer-checked:bg-accent peer-checked:text-noir peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                      <Icon name="check" size={12} strokeWidth="3" />
                    </span>
                    <span>
                      <span className="font-semibold text-white">Yes, text me.</span> I agree to receive SMS/MMS messages from Ultimate Diamond, including its
                      Ultimate Watch brand, at the mobile number I provided: appointment confirmations and reminders, order and service updates, replies
                      to my questions, and occasional offers. Messages may be sent using automated technology. Consent is not a condition of purchase.
                      Message frequency varies. Message and data rates may apply. Reply STOP to cancel or HELP for help. See our{' '}
                      <Link to="/policies/privacy-policy" className="text-accent hover:text-champagne">
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link to="/policies/terms-and-conditions" className="text-accent hover:text-champagne">
                        SMS Terms
                      </Link>
                      .
                    </span>
                  </label>
                </div>
              </StepCard>

              <Reveal variant="up" className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] text-white/40">Fields marked * are required.</p>
                <LuxeButton type="submit" className="px-12">
                  Submit
                </LuxeButton>
              </Reveal>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
