import useScrollFx, { clamp01 } from './useScrollFx';
import { cn } from '../../utils/helpers';

// A panel that "opens" from a rounded, inset card to full width as it scrolls into view.
export default function Unfold({ as: Tag = 'section', className, children, ...rest }) {
  const ref = useScrollFx((el, rect, vh) => {
    const p = clamp01((vh - rect.top) / (vh * 0.6));
    const eased = 1 - Math.pow(1 - p, 3);
    el.style.setProperty('--p', eased.toFixed(3));
  });

  return (
    <Tag ref={ref} className={cn('unfold', className)} {...rest}>
      {children}
    </Tag>
  );
}
