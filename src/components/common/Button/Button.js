import { Link } from 'react-router-dom';
import { cn } from '../../../utils/helpers';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded border px-8 py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300';

const VARIANTS = {
  primary: 'border-transparent bg-accent text-noir hover:bg-champagne',
  accent: 'border-transparent bg-accent text-noir hover:bg-champagne',
  outline: 'border-white/40 text-white hover:border-accent hover:bg-accent hover:text-noir',
  light: 'border-white text-white hover:bg-white hover:text-noir',
};

export default function Button({ to, variant = 'primary', full = false, className, children, ...rest }) {
  const classes = cn(BASE, VARIANTS[variant], full && 'w-full', className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
