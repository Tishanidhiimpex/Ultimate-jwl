import useInView from './useInView';
import { cn } from '../../utils/helpers';

// Heading whose words slide up out of a mask, one after another.
// parts: a string, or an array of strings / { t: 'text', c: 'classes for these words' } / { br: true }
//   <SplitText as="h2" parts={['Shop By ', { t: 'Category', c: 'italic text-gold-shimmer' }]} />
export default function SplitText({ as: Tag = 'span', parts, className, delay = 0, step = 70, threshold = 0.3 }) {
  const [ref, inView] = useInView({ threshold });
  const list = (Array.isArray(parts) ? parts : [parts]).map((p) => (typeof p === 'string' ? { t: p } : p));
  const label = list.map((p) => (p.br ? ' ' : p.t)).join('');

  let index = 0;
  return (
    <Tag
      ref={ref}
      aria-label={label}
      className={cn('split', inView && 'is-in', className)}
      style={{ '--base': `${delay}ms`, '--step': `${step}ms` }}
    >
      {list.map((part, pi) => {
        if (part.br) return <br key={pi} />;
        return part.t.split(/(\s+)/).map((word, wi) => {
          if (!word) return null;
          if (/^\s+$/.test(word)) return ' ';
          const i = index++;
          return (
            <span key={`${pi}-${wi}`} className="split-word" aria-hidden="true">
              <span className={part.c} style={{ '--i': i }}>
                {word}
              </span>
            </span>
          );
        });
      })}
    </Tag>
  );
}
