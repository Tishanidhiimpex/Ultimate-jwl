import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import ProductCard from '../../components/common/ProductCard/ProductCard';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { cn, formatPrice, jewelryImage } from '../../utils/helpers';

const SIDE_IMAGE = jewelryImage('1529634597503-139d3726fed5', 900, 1100, 'center'); // centre crop keeps both hands in view

const PERKS = ['Track your orders in one place', 'Save pieces to your wishlist', 'Check out faster next time'];

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'user' },
  { id: 'orders', label: 'My Orders', icon: 'bag' },
  { id: 'wishlist', label: 'Wishlist', icon: 'heart' },
  { id: 'details', label: 'Account Details', icon: 'shield' },
];

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

/* ---- Shared input ---------------------------------------------------------- */

function Input({ label, error, className, right, ...rest }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1 flex items-center justify-between text-[12px] text-white/55">
        {label}
        {right}
      </span>
      <input
        aria-invalid={Boolean(error)}
        className={cn(
          'w-full rounded-lg border bg-noir-50 px-3.5 py-2.5 text-[14px] text-white/85 outline-none transition-colors focus:border-white/40',
          error ? 'border-red-400' : 'border-white/10'
        )}
        {...rest}
      />
      {error && <span className="mt-1 block text-[12px] text-red-600">{error}</span>}
    </label>
  );
}

function PasswordInput({ label, value, onChange, error, right, autoComplete }) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between text-[12px] text-white/55">
        {label}
        {right}
      </span>
      <span className="relative block">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          className={cn(
            'w-full rounded-lg border bg-noir-50 py-2.5 pl-3.5 pr-16 text-[14px] text-white/85 outline-none transition-colors focus:border-white/40',
            error ? 'border-red-400' : 'border-white/10'
          )}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-medium text-accent hover:text-white"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </span>
      {error && <span className="mt-1 block text-[12px] text-red-600">{error}</span>}
    </label>
  );
}

/* ---- Signed out: sign in / create account ---------------------------------- */

function AuthForm() {
  const { signIn } = useCart();
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', news: true });
  const [errors, setErrors] = useState({});
  const creating = mode === 'create';

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (creating && !form.firstName.trim()) found.firstName = 'Please enter your first name';
    if (!isEmail(form.email)) found.email = 'Enter a valid email address';
    if (creating ? form.password.length < 8 : !form.password) {
      found.password = creating ? 'Use at least 8 characters' : 'Please enter your password';
    }
    setErrors(found);
    if (Object.keys(found).length) return;

    // TODO: call the real sign-in / sign-up API here. Only the profile is kept, never the password.
    const nameFromEmail = form.email.split('@')[0].replace(/[._-]+/g, ' ');
    signIn({
      firstName: creating ? form.firstName.trim() : nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
      lastName: creating ? form.lastName.trim() : '',
      email: form.email.trim(),
    });
  };

  return (
    <section className="bg-noir-100 py-10 lg:py-16">
      <div className="container">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-noir-50 shadow-deep lg:grid-cols-2">
          {/* Image side */}
          <div className="relative hidden min-h-[560px] lg:block">
            <img src={SIDE_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-x-10 bottom-10 text-white">
              <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-8 bg-accent" />
                Members
              </span>
              <p className="mt-3 font-heading text-[34px] leading-tight">
                Your jewelry journey, <em className="text-accent">all in one place</em>
              </p>
              <ul className="mt-6 space-y-2.5">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 text-[14px] text-white/85">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/25 text-accent">
                      <Icon name="check" size={12} strokeWidth="2.5" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form side */}
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="flex rounded-full bg-noir-100 p-1">
              {[
                { id: 'signin', label: 'Sign In' },
                { id: 'create', label: 'Create Account' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchMode(t.id)}
                  className={cn(
                    'flex-1 rounded-full py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-all',
                    mode === t.id ? 'bg-accent text-noir shadow-sm' : 'text-white hover:text-accent'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <h1 className="mt-8 text-[34px] leading-tight">
              {creating ? (
                <>
                  Create your <em className="text-accent">account</em>
                </>
              ) : (
                <>
                  Welcome <em className="text-accent">back</em>
                </>
              )}
            </h1>
            <p className="mt-2 text-[14px] text-white/55">
              {creating ? 'Join us to save favourites and track every order.' : 'Sign in to see your orders and saved pieces.'}
            </p>

            <form noValidate onSubmit={handleSubmit} className="mt-7 space-y-4">
              {creating && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="First name" value={form.firstName} onChange={set('firstName')} error={errors.firstName} autoComplete="given-name" />
                  <Input label="Last name" value={form.lastName} onChange={set('lastName')} autoComplete="family-name" />
                </div>
              )}
              <Input label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <PasswordInput
                label="Password"
                value={form.password}
                onChange={set('password')}
                error={errors.password}
                autoComplete={creating ? 'new-password' : 'current-password'}
                right={
                  !creating && (
                    <Link to="/contact" className="text-accent hover:text-white">
                      Forgot password?
                    </Link>
                  )
                }
              />

              {creating && (
                <label className="flex cursor-pointer items-center gap-3 text-[13px] text-white">
                  <input type="checkbox" checked={form.news} onChange={set('news')} className="peer sr-only" />
                  <span className="grid h-[18px] w-[18px] place-items-center rounded border border-white/25 bg-noir-50 text-transparent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-noir peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                    {form.news && <Icon name="check" size={12} strokeWidth="2.5" />}
                  </span>
                  Send me new collections and private offers
                </label>
              )}

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-champagne"
              >
                {creating ? 'Create Account' : 'Sign In'}
                <Icon name="arrowRight" size={14} />
              </button>
            </form>

            <p className="mt-6 text-center text-[13px] text-white/55">
              {creating ? 'Already have an account? ' : 'New to Ultimate JWL? '}
              <button
                type="button"
                onClick={() => switchMode(creating ? 'signin' : 'create')}
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                {creating ? 'Sign in' : 'Create an account'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Signed in: dashboard tabs --------------------------------------------- */

function OrderCard({ order }) {
  return (
    <li className="rounded-2xl border border-white/10 bg-noir-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">Order #{order.number}</p>
          <p className="text-[12px] text-white/55">Placed on {formatDate(order.date)} · {order.payment.title}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[12px] font-medium text-amber-700">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          {order.status}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <div className="flex -space-x-3">
          {order.items.slice(0, 4).map((item) => (
            <img key={item.key} src={item.images[0]} alt={item.name} className="h-12 w-12 rounded-full border-2 border-noir object-cover" />
          ))}
          {order.items.length > 4 && (
            <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-noir bg-noir-100 text-[12px] text-white">
              +{order.items.length - 4}
            </span>
          )}
        </div>
        <div className="text-right">
          <p className="text-[12px] text-white/55">
            {order.items.reduce((sum, i) => sum + i.qty, 0)} items
          </p>
          <p className="font-heading text-[22px] leading-none text-white">{formatPrice(order.total)}</p>
        </div>
      </div>
    </li>
  );
}

function EmptyState({ icon, title, text, to, cta }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 px-6 py-14 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-noir-100 text-accent">
        <Icon name={icon} size={24} />
      </span>
      <p className="mt-4 font-heading text-[24px] text-white">{title}</p>
      <p className="mt-1 text-[14px] text-white/55">{text}</p>
      <Link
        to={to}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
      >
        {cta} <Icon name="arrowRight" size={14} />
      </Link>
    </div>
  );
}

function DetailsForm() {
  const { user, updateUser } = useCart();
  const [form, setForm] = useState({ firstName: user.firstName, lastName: user.lastName, email: user.email });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const set = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isEmail(form.email)) {
      setError('Enter a valid email address');
      return;
    }
    setError('');
    updateUser({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim() });
    setSaved(true);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-noir-50 p-6 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="First name" value={form.firstName} onChange={set('firstName')} autoComplete="given-name" />
        <Input label="Last name" value={form.lastName} onChange={set('lastName')} autoComplete="family-name" />
        <Input label="Email" type="email" value={form.email} onChange={set('email')} error={error} autoComplete="email" className="sm:col-span-2" />
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button
          type="submit"
          className="rounded-full bg-accent px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
        >
          Save Changes
        </button>
        {saved && (
          <span className="flex animate-fade-up items-center gap-1.5 text-[13px] text-emerald-700">
            <Icon name="check" size={14} strokeWidth="2" /> Saved
          </span>
        )}
      </div>
    </form>
  );
}

function Dashboard() {
  const { user, signOut, orders, wishlist, cartCount } = useCart();
  const [tab, setTab] = useState('overview');
  const saved = wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean).reverse();
  const initials = `${user.firstName[0] || ''}${user.lastName[0] || ''}`.toUpperCase();

  const stats = [
    { label: 'Orders', value: orders.length, icon: 'bag', tab: 'orders' },
    { label: 'Wishlist', value: wishlist.length, icon: 'heart', tab: 'wishlist' },
    { label: 'In Your Bag', value: cartCount, icon: 'diamond', to: '/cart' },
  ];

  return (
    <>
      <section className="border-b border-white/10 bg-noir-100 py-8 lg:py-10">
        <div className="container flex items-center gap-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-noir-100 font-heading text-[24px] text-accent">
            {initials}
          </span>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.25em] text-accent">My Account</p>
            <h1 className="text-[34px] leading-tight md:text-[42px]">
              Hello, <em className="text-accent">{user.firstName}</em>
            </h1>
          </div>
        </div>
      </section>

      <section className="container grid gap-8 py-10 lg:grid-cols-[240px_1fr] lg:items-start lg:gap-10 lg:py-12">
        {/* Side navigation */}
        <nav aria-label="Account" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 lg:sticky lg:top-[100px] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-[14px] transition-colors',
                tab === t.id ? 'bg-accent text-noir' : 'text-white hover:bg-noir-100'
              )}
            >
              <Icon name={t.icon} size={17} className={tab === t.id ? 'text-accent' : 'text-white/55'} />
              {t.label}
            </button>
          ))}
          <button
            onClick={signOut}
            className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-[14px] text-white/55 transition-colors hover:bg-red-50 hover:text-red-600 lg:mt-4 lg:border-t lg:border-white/10 lg:pt-5"
          >
            <Icon name="arrowRight" size={17} />
            Sign Out
          </button>
        </nav>

        {/* Content */}
        <div key={tab} className="animate-fade-up">
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((s) => {
                  const body = (
                    <>
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-noir-100 text-accent">
                        <Icon name={s.icon} size={19} />
                      </span>
                      <span>
                        <span className="block font-heading text-[30px] leading-none text-white">{s.value}</span>
                        <span className="text-[13px] text-white/55">{s.label}</span>
                      </span>
                    </>
                  );
                  const cls =
                    'flex items-center gap-4 rounded-2xl border border-white/10 bg-noir-50 p-5 text-left transition-colors hover:border-accent/50';
                  return s.to ? (
                    <Link key={s.label} to={s.to} className={cls}>{body}</Link>
                  ) : (
                    <button key={s.label} onClick={() => setTab(s.tab)} className={cls}>{body}</button>
                  );
                })}
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[24px]">Recent Order</h2>
                  {orders.length > 0 && (
                    <button onClick={() => setTab('orders')} className="text-[13px] text-accent hover:text-white">
                      View all
                    </button>
                  )}
                </div>
                {orders.length ? (
                  <ul>
                    <OrderCard order={orders[0]} />
                  </ul>
                ) : (
                  <EmptyState icon="bag" title="No orders yet" text="When you place an order it will appear here." to="/shop" cta="Start Shopping" />
                )}
              </div>

              <div className="rounded-2xl bg-noir-100 p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-7">
                <div>
                  <p className="font-heading text-[24px]">Need help choosing?</p>
                  <p className="mt-1 text-[14px] text-white/65">Book a private appointment with one of our diamond specialists.</p>
                </div>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] hover:bg-champagne sm:mt-0"
                >
                  <Icon name="calendar" size={15} /> Book Now
                </Link>
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <>
              <h2 className="mb-5 text-[26px]">My Orders</h2>
              {orders.length ? (
                <ul className="space-y-4">
                  {orders.map((o) => (
                    <OrderCard key={o.number} order={o} />
                  ))}
                </ul>
              ) : (
                <EmptyState icon="bag" title="No orders yet" text="When you place an order it will appear here." to="/shop" cta="Start Shopping" />
              )}
            </>
          )}

          {tab === 'wishlist' && (
            <>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-[26px]">Wishlist</h2>
                {saved.length > 0 && (
                  <Link to="/wishlist" className="text-[13px] text-accent hover:text-white">
                    Open full wishlist
                  </Link>
                )}
              </div>
              {saved.length ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
                  {saved.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <EmptyState icon="heart" title="Nothing saved yet" text="Tap the heart on any piece to save it here." to="/shop" cta="Explore Jewelry" />
              )}
            </>
          )}

          {tab === 'details' && (
            <>
              <h2 className="mb-5 text-[26px]">Account Details</h2>
              <DetailsForm />
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default function Account() {
  const { user } = useCart();
  return user ? <Dashboard /> : <AuthForm />;
}
