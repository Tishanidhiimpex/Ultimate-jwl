import useInView from './useInView';
import { cn } from '../../utils/helpers';

// Animates its children in when scrolled into view.
// variant: up | left | right | scale | blur | fade | clip | clip-x
// Put hover transforms on a child element, not on Reveal itself (they share `transition`).
export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  duration,
  threshold = 0.2,
  className,
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView({ threshold });
  const vars = { '--delay': `${delay}ms`, ...(duration ? { '--dur': `${duration}ms` } : null) };

  // A fully clipped element counts as "not visible" to the browser, so it would never be
  // revealed. For wipe variants we watch an unclipped outer box and clip the inner one.
  if (variant.startsWith('clip')) {
    return (
      <Tag ref={ref} className={className} style={style} {...rest}>
        <div data-v={variant} className={cn('reveal h-full w-full', inView && 'is-in')} style={vars}>
          {children}
        </div>
      </Tag>
    );
  }

  return (
    <Tag ref={ref} data-v={variant} className={cn('reveal', inView && 'is-in', className)} style={{ ...vars, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
