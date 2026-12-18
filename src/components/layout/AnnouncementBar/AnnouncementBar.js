import { useEffect, useState } from 'react';
import { SITE } from '../../../constants/site';

const MESSAGES = [
  `Complimentary insured shipping on orders over $${SITE.freeShippingThreshold}`,
  '30-day hassle-free returns',
  'Lifetime warranty on every piece',
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary px-4 py-2.5 text-center text-[11px] uppercase tracking-[0.18em] text-white">
      <p key={index} className="animate-fade-up">{MESSAGES[index]}</p>
    </div>
  );
}
