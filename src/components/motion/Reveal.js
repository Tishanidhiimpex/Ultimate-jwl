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

  return (
    <Tag
      ref={ref}
      data-v={variant}
      className={cn('reveal', inView && 'is-in', className)}
      style={{ '--delay': `${delay}ms`, ...(duration ? { '--dur': `${duration}ms` } : null), ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
