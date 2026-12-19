import { Link } from 'react-router-dom';
import Icon from '../../common/Icon/Icon';
import { SITE } from '../../../constants/site';

// Thin bar above the header: phone (left), Book an Appointment (centre), email (right).
// On small screens only the booking link shows.
const sideLink = 'group hidden items-center gap-2 text-white/70 transition-colors duration-300 hover:text-champagne md:flex';

export default function AnnouncementBar() {
  const tel = SITE.phone.replace(/\s/g, '');
  return (
    <div className="relative overflow-hidden border-b border-white/[0.06] bg-black text-[11px] uppercase tracking-[0.22em]">
      {/* Slow light sweep across the bar */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-[sweep_6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-accent/15 to-transparent" />

      <div className="container relative grid grid-cols-1 items-center py-2.5 md:grid-cols-3">
        <a href={`tel:${tel}`} className={sideLink}>
          <Icon name="phone" size={12} className="text-accent transition-transform duration-300 group-hover:-rotate-12" />
          <span className="tracking-[0.14em]">{SITE.phone}</span>
        </a>

        <Link to="/book-an-appointment" className="group flex items-center justify-center gap-3 font-medium text-white transition-colors duration-300 hover:text-champagne">
          <Icon name="diamond" size={11} className="text-accent transition-transform duration-500 group-hover:rotate-180" />
          <span className="relative">
            Book an Appointment
            <span className="absolute -bottom-1 left-0 h-px w-full origin-center scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
          </span>
          <Icon name="diamond" size={11} className="text-accent transition-transform duration-500 group-hover:rotate-180" />
        </Link>

        <a href={`mailto:${SITE.email}`} className={`${sideLink} justify-self-end`}>
          <Icon name="mail" size={12} className="text-accent" />
          <span className="normal-case tracking-[0.06em]">{SITE.email}</span>
        </a>
      </div>
    </div>
  );
}
