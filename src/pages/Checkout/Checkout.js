import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import { SITE } from '../../constants/site';
import { useCart } from '../../context/CartContext';
import { cn, formatPrice } from '../../utils/helpers';
import { scrollToTop } from '../../components/motion/SiteMotion';

const COUNTRIES = ['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Canada', 'Australia'];

const PAYMENT_METHODS = [
  { id: 'card', title: 'Credit / Debit Card', text: 'Visa, Mastercard, American Express' },
  { id: 'upi', title: 'UPI', text: 'Google Pay, PhonePe, Paytm and more' },
  { id: 'netbanking', title: 'Net Banking', text: 'All major banks supported' },
  { id: 'store', title: 'Pay at Store', text: 'Reserve now, pay when you visit us' },
];

const STEPS = ['Bag', 'Details', 'Confirmation'];

const EMPTY_FORM = {
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  postal: '',
  country: 'India',
  gift: false,
  giftMessage: '',
};

const REQUIRED = ['email', 'phone', 'firstName', 'lastName', 'address', 'city', 'state', 'postal'];

const validate = (form) => {
  const errors = {};
  REQUIRED.forEach((key) => {
    if (!form[key].trim()) errors[key] = 'This field is required';
  });
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address';
  if (form.phone && form.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a valid phone number';
  return errors;
};

/* ---- Small building blocks ------------------------------------------------ */

function Steps({ current }) {
  return (
    <ol className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] sm:gap-3">
      {STEPS.map((step, i) => (
        <li key={step} className="flex items-center gap-2 sm:gap-3">
          <span
            className={cn(
              'flex items-center gap-2',
              i < current ? 'text-accent' : i === current ? 'text-white' : 'text-white/35'
            )}
          >
            <span
              className={cn(
                'grid h-6 w-6 place-items-center rounded-full text-[11px]',
                i < current ? 'bg-accent text-noir' : i === current ? 'bg-accent text-noir' : 'border border-white/10'
              )}
            >
              {i < current ? <Icon name="check" size={12} strokeWidth="2.5" /> : i + 1}
            </span>
            <span className="hidden sm:inline">{step}</span>
          </span>
          {i < STEPS.length - 1 && <span className="h-px w-6 bg-white/15 sm:w-10" />}
        </li>
      ))}
    </ol>
  );
}

function Field({ label, name, form, errors, onChange, optional, className, ...rest }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1 block text-[12px] text-white/55">
        {label}
        {optional && <span className="text-white/40"> (optional)</span>}
      </span>
      <input
        name={name}
        value={form[name]}
        onChange={onChange}
        aria-invalid={Boolean(errors[name])}
        className={cn(
          'w-full rounded-lg border bg-noir-50 px-3.5 py-2.5 text-[14px] text-white/85 outline-none transition-colors placeholder:text-white/35 focus:border-white/40',
          errors[name] ? 'border-red-400' : 'border-white/10'
        )}
        {...rest}
      />
      {errors[name] && <span className="mt-1 block text-[12px] text-red-600">{errors[name]}</span>}
    </label>
  );
}

function Section({ number, title, children }) {
  return (
    <section className="p-5 sm:p-6">
      <h2 className="flex items-center gap-2.5 text-[20px]">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-noir-100 font-heading text-[14px] text-accent">
          {number}
        </span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function OptionCard({ checked, onSelect, name, title, text, right }) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors',
        checked ? 'border-white/40 bg-noir-100/60' : 'border-white/10 hover:border-white/40'
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="peer sr-only" />
      <span
        className={cn(
          'grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-accent',
          checked ? 'border-white/40' : 'border-white/10'
        )}
      >
        {checked && <span className="h-2 w-2 rounded-full bg-accent" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2 text-[13px] font-medium text-white">
          {title}
          {right && <span className="shrink-0">{right}</span>}
        </span>
        <span className="block truncate text-[11px] text-white/55">{text}</span>
      </span>
    </label>
  );
}

/* ---- Page ------------------------------------------------------------------ */

export default function Checkout() {
  const { items, cartCount, cartTotal, clearCart, user, addOrder } = useCart();
  // Signed-in customers start with their details filled in
  const [form, setForm] = useState(() =>
    user ? { ...EMPTY_FORM, firstName: user.firstName, lastName: user.lastName, email: user.email } : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState('card');
  const [order, setOrder] = useState(null); // set once the order is placed

  const freeShipping = cartTotal >= SITE.freeShippingThreshold;
  // Insured standard shipping: free above the threshold
  const shippingCost = freeShipping ? 0 : SITE.shippingFee;
  const total = cartTotal + shippingCost;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    // TODO: send the order to the backend and redirect to the payment gateway (Razorpay / Stripe etc.)
    const placed = {
      number: `UJ${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      status: payment === 'store' ? 'Reserved' : 'Processing',
      email: form.email,
      name: form.firstName,
      address: [form.address, form.apartment, form.city, form.state, form.postal, form.country].filter(Boolean).join(', '),
      items,
      total,
      payment: PAYMENT_METHODS.find((p) => p.id === payment),
    };
    setOrder(placed);
    addOrder(placed);
    clearCart();
    scrollToTop();
  };

  /* Order placed */
  if (order) {
    return (
      <section className="bg-noir-100 py-14 lg:py-20">
        <div className="container max-w-2xl">
          <div className="mb-10 flex justify-center">
            <Steps current={2} />
          </div>
          <div className="rounded-3xl border border-white/10 bg-noir-50 p-8 text-center sm:p-12">
            <span className="mx-auto grid h-20 w-20 animate-fade-up place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Icon name="check" size={36} strokeWidth="2" />
            </span>
            <h1 className="mt-6 text-[38px] leading-tight md:text-[46px]">
              Thank You, <em className="text-accent">{order.name}</em>
            </h1>
            <p className="mt-3 text-white/55">
              Your order <span className="font-semibold text-white">#{order.number}</span> has been received. A confirmation
              will be sent to <span className="text-white">{order.email}</span>.
            </p>

            <ul className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 text-left">
              {order.items.map((item) => (
                <li key={item.key} className="flex items-center gap-4 p-4">
                  <img src={item.images[0]} alt="" className="h-14 w-14 rounded-lg object-cover" />
                  <span className="flex-1">
                    <span className="block font-heading text-[18px] text-white">{item.name}</span>
                    <span className="text-[12px] text-white/55">
                      Qty {item.qty}
                      {item.size && ` · Size ${item.size}`}
                    </span>
                  </span>
                  <span className="text-[14px] font-medium text-white">{formatPrice(item.price * item.qty)}</span>
                </li>
              ))}
              <li className="flex justify-between p-4 text-[14px]">
                <span className="text-white/55">
                  Insured shipping · {order.payment.title}
                </span>
                <span className="font-heading text-[22px] text-white">{formatPrice(order.total)}</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/shop"
                className="rounded-full bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
              >
                Continue Shopping
              </Link>
              <Link
                to={user ? '/account' : '/contact'}
                className="rounded-full border border-white/25 px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white/40"
              >
                {user ? 'View My Orders' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* Nothing to check out */
  if (!items.length) {
    return (
      <section className="container py-20 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-noir-100 text-accent">
          <Icon name="bag" size={32} />
        </span>
        <h1 className="mt-6 text-[36px]">Your bag is empty</h1>
        <p className="mt-2 text-white/55">Add a piece to your bag before checking out.</p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir hover:bg-champagne"
        >
          Start Shopping <Icon name="arrowRight" size={14} />
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-white/10 bg-noir-100 py-8">
        <div className="container flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Link to="/cart" className="group inline-flex items-center gap-1.5 text-[13px] text-white/55 hover:text-white">
              <Icon name="chevronLeft" size={13} className="transition-transform group-hover:-translate-x-0.5" />
              Back to bag
            </Link>
            <h1 className="mt-2 text-[36px] leading-[1.05] md:text-[44px]">
              Secure <em className="text-accent">Checkout</em>
            </h1>
          </div>
          <Steps current={1} />
        </div>
      </section>

      <form noValidate onSubmit={handleSubmit} className="container grid gap-8 py-10 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-10 lg:py-12">
        <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-noir-50">
          <Section number="1" title="Contact Details">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Email" name="email" type="email" autoComplete="email" form={form} errors={errors} onChange={handleChange} />
              <Field label="Phone" name="phone" type="tel" autoComplete="tel" form={form} errors={errors} onChange={handleChange} />
            </div>
          </Section>

          <Section number="2" title="Shipping Address">
            <div className="grid gap-3 sm:grid-cols-6">
              <Field label="First name" name="firstName" autoComplete="given-name" form={form} errors={errors} onChange={handleChange} className="sm:col-span-3" />
              <Field label="Last name" name="lastName" autoComplete="family-name" form={form} errors={errors} onChange={handleChange} className="sm:col-span-3" />
              <Field label="Address" name="address" autoComplete="address-line1" form={form} errors={errors} onChange={handleChange} className="sm:col-span-4" />
              <Field label="Apartment / Suite" name="apartment" optional autoComplete="address-line2" form={form} errors={errors} onChange={handleChange} className="sm:col-span-2" />
              <Field label="City" name="city" autoComplete="address-level2" form={form} errors={errors} onChange={handleChange} className="sm:col-span-2" />
              <Field label="State" name="state" autoComplete="address-level1" form={form} errors={errors} onChange={handleChange} className="sm:col-span-2" />
              <Field label="PIN / ZIP" name="postal" autoComplete="postal-code" form={form} errors={errors} onChange={handleChange} className="sm:col-span-2" />
              <label className="block sm:col-span-3">
                <span className="mb-1 block text-[12px] text-white/55">Country</span>
                <span className="relative block">
                  <select
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    autoComplete="country-name"
                    className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-noir-50 px-3.5 py-2.5 pr-10 text-[14px] text-white/85 outline-none focus:border-white/40"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <Icon name="chevronDown" size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                </span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 text-[13px] text-white sm:col-span-3 sm:mt-5">
                <input type="checkbox" name="gift" checked={form.gift} onChange={handleChange} className="peer sr-only" />
                <span className="grid h-[18px] w-[18px] place-items-center rounded border border-white/25 bg-noir-50 text-transparent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-noir peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                  {form.gift && <Icon name="check" size={12} strokeWidth="2.5" />}
                </span>
                This is a gift — add wrapping &amp; a note
              </label>
            </div>
            {form.gift && (
              <textarea
                name="giftMessage"
                value={form.giftMessage}
                onChange={handleChange}
                rows={3}
                maxLength={200}
                placeholder="Your gift message (we will hand-write it on a card)"
                className="mt-3 w-full animate-fade-up rounded-lg border border-white/10 px-3.5 py-2.5 text-[14px] outline-none focus:border-white/40"
              />
            )}
          </Section>

          <Section number="3" title="Payment">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {PAYMENT_METHODS.map((p) => (
                <OptionCard
                  key={p.id}
                  name="payment"
                  checked={payment === p.id}
                  onSelect={() => setPayment(p.id)}
                  title={p.title}
                  text={p.text}
                />
              ))}
            </div>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-white/55">
              <Icon name="shield" size={15} className="text-accent" />
              {payment === 'store'
                ? 'Your pieces will be reserved for 7 days. Pay by any method when you visit.'
                : 'You will complete payment on our secure payment page after placing the order.'}
            </p>
          </Section>
        </div>

        {/* Summary */}
        <aside className="rounded-3xl border border-white/10 bg-noir-100 p-7 lg:sticky lg:top-[100px]">
          <h2 className="text-[26px]">Your Order</h2>
          <span className="mt-3 block h-px w-10 bg-accent" />

          {/* Inner padding keeps the qty badges and prices clear of the scroll box edges */}
          <ul className="no-scrollbar -mx-2 mt-4 max-h-[320px] space-y-4 overflow-y-auto px-2 pb-1 pt-3" data-lenis-prevent>
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-4">
                <span className="relative shrink-0">
                  <img src={item.images[0]} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <span className="absolute -right-2 -top-2 grid h-5 min-w-[20px] place-items-center rounded-full bg-accent px-1 text-[11px] text-noir">
                    {item.qty}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-heading text-[18px] text-white">{item.name}</span>
                  <span className="block text-[12px] text-white/55">
                    {item.metal}
                    {item.size && ` · Size ${item.size}`}
                  </span>
                </span>
                <span className="text-[14px] font-medium text-white">{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-white/55">Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</dt>
              <dd className="font-medium text-white">{formatPrice(cartTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/55">Shipping</dt>
              <dd className={shippingCost ? 'font-medium text-white' : 'font-medium text-emerald-700'}>
                {shippingCost ? formatPrice(shippingCost) : 'Free'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/55">Tax</dt>
              <dd className="text-white/55">Included</dd>
            </div>
            <div className="flex items-end justify-between border-t border-white/10 pt-5">
              <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white">Total</dt>
              <dd className="font-heading text-[36px] leading-none text-white">{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-champagne"
          >
            <Icon name="shield" size={15} />
            {payment === 'store' ? 'Reserve My Order' : 'Place Order'}
          </button>
          <p className="mt-3 text-center text-[12px] text-white/55">
            By placing your order you agree to our terms and privacy policy.
          </p>
        </aside>
      </form>
    </>
  );
}
