import { useEffect, useRef, useState } from 'react';
import { formatPrice } from '../../utils/helpers';

// Counts smoothly from the previous value to the new one
export function useTween(value, duration = 700) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let frame;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(a + (value - a) * eased);
      if (t < 1) frame = requestAnimationFrame(step);
      else from.current = value;
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      from.current = value;
    };
  }, [value, duration]);
  return shown;
}

// A price that counts up or down to its new value (cart and checkout totals)
export default function Money({ value, className }) {
  return <span className={className}>{formatPrice(Math.round(useTween(value)))}</span>;
}
