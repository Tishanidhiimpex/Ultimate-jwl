import { useEffect, useState } from 'react';
import Icon from '../../common/Icon/Icon';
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
    <div className="relative overflow-hidden border-b border-white/[0.06] bg-black px-4 py-2.5 text-center text-[11px] uppercase tracking-[0.22em] text-white/70">
      {/* Slow light sweep across the bar */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-[sweep_6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
      <p key={index} className="relative flex animate-fade-up items-center justify-center gap-3">
        <Icon name="diamond" size={11} className="text-accent" />
        {MESSAGES[index]}
        <Icon name="diamond" size={11} className="text-accent" />
      </p>
    </div>
  );
}
