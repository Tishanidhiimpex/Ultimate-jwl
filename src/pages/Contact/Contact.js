import { useState } from 'react';
import SectionHeading from '../../components/common/SectionHeading/SectionHeading';
import Button from '../../components/common/Button/Button';
import { SITE } from '../../constants/site';

const INITIAL = { name: '', phone: '', email: '', company: '', subject: '', message: '' };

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
    [
      'Stores',
      <a href={SITE.mapUrl} className="transition-colors hover:text-champagne">
        {SITE.address}
      </a>,
    ],
    [
      'Hours',
      SITE.hours.map((h) => (
        <span key={h.days} className="block">
          {h.days}: {h.time}
        </span>
      )),
    ],
    [
      'Contact',
      <>
        <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="block">{SITE.phone}</a>
        <a href={`mailto:${SITE.email}`} className="block">{SITE.email}</a>
      </>,
    ],
  ];

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="We're Here To Help"
          title="Contact Us"
          subtitle="Contact us about anything related to our company or services. We'll do our best to get back to you as soon as possible."
        />
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <aside className="space-y-5 bg-noir-100 p-9">
            {details.map(([title, value]) => (
              <div key={title}>
                <h3 className="text-xl">{title}</h3>
                <p className="text-white/55">{value}</p>
              </div>
            ))}
          </aside>

          {sent ? (
            <p className="self-center font-heading text-[26px] text-white">
              Thank you! We'll be in touch shortly.
            </p>
          ) : (
            <form className="grid content-start gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <input name="name" placeholder="Name *" required value={form.name} onChange={handleChange} className="form-field" />
                <input name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={handleChange} className="form-field" />
                <input name="email" type="email" placeholder="Email *" required value={form.email} onChange={handleChange} className="form-field" />
                <input name="company" placeholder="Company" value={form.company} onChange={handleChange} className="form-field" />
              </div>
              <input name="subject" placeholder="Subject *" required value={form.subject} onChange={handleChange} className="form-field" />
              <textarea name="message" rows="6" placeholder="Question *" required value={form.message} onChange={handleChange} className="form-field resize-y" />
              <Button type="submit" className="justify-self-start">Submit</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
