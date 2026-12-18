import { Link } from 'react-router-dom';
import { cn } from '../../../utils/helpers';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded border px-8 py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300';

const VARIANTS = {
  primary: 'border-transparent bg-primary text-white hover:bg-primary-light',
  accent: 'border-transparent bg-accent text-white hover:bg-accent-dark',
  outline: 'border-primary text-primary hover:bg-primary hover:text-white',
  light: 'border-white text-white hover:bg-white hover:text-primary',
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
