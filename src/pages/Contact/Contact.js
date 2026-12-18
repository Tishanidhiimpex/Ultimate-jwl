import { useState } from 'react';
import SectionHeading from '../../components/common/SectionHeading/SectionHeading';
import Button from '../../components/common/Button/Button';
import { SITE } from '../../constants/site';

const INITIAL = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send form data to backend / email service
    setSent(true);
    setForm(INITIAL);
  };

  const details = [
    ['Visit Our Showroom', SITE.address],
    ['Call Us', <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>],
    ['Email', <a href={`mailto:${SITE.email}`}>{SITE.email}</a>],
    ['Hours', 'Mon – Sat: 10:00 AM – 7:00 PM'],
  ];

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="We're Here To Help"
          title="Book a Consultation"
          subtitle="Questions about a piece, sizing or a custom design? Our jewelry specialists will get back to you within one business day."
        />
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <aside className="space-y-5 bg-soft p-9">
            {details.map(([title, value]) => (
              <div key={title}>
                <h3 className="text-xl">{title}</h3>
                <p className="text-muted">{value}</p>
              </div>
            ))}
          </aside>

          {sent ? (
            <p className="self-center font-heading text-[26px] text-primary">
              Thank you! We'll be in touch shortly.
            </p>
          ) : (
            <form className="grid content-start gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <input name="name" placeholder="Full name" required value={form.name} onChange={handleChange} className="form-field" />
                <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} className="form-field" />
              </div>
              <input name="phone" type="tel" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} className="form-field" />
              <textarea name="message" rows="6" placeholder="How can we help?" required value={form.message} onChange={handleChange} className="form-field resize-y" />
              <Button type="submit" className="justify-self-start">Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
