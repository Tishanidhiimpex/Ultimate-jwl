import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import { cn } from '../../../utils/helpers';

// Pill button for dark sections: a light sweep crosses it and the arrow slides on hover.
const VARIANTS = {
  gold: 'bg-accent text-noir hover:bg-champagne hover:shadow-[0_14px_40px_-12px_rgba(184,151,90,0.8)]',
  ghost: 'border border-white/25 bg-white/[0.03] text-white backdrop-blur-sm hover:border-accent hover:text-champagne',
};

export default function LuxeButton({ to, variant = 'gold', arrow = true, className, children, ...rest }) {
  const classes = cn(
    'group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-[12px] font-medium uppercase tracking-[0.22em] transition-all duration-500',
    VARIANTS[variant],
    className
  );

  const content = (
    <>
      <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-all duration-700 ease-out group-hover/btn:left-[150%]" />
      <span className="relative">{children}</span>
      {arrow && (
        <Icon name="arrowRight" size={15} className="relative transition-transform duration-500 group-hover/btn:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} data-magnetic="0.25" className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button data-magnetic="0.25" className={classes} {...rest}>
      {content}
    </button>
  );
}
