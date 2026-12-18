import { cn } from '../../../utils/helpers';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const centered = align === 'center';

  return (
    <div className={cn('mb-12', centered ? 'text-center' : 'text-left')}>
      {eyebrow && <span className="eyebrow mb-2.5">{eyebrow}</span>}
      <h2 className="text-[clamp(30px,4vw,44px)]">{title}</h2>
      {subtitle && (
        <p className={cn('mt-3.5 max-w-xl text-white/55', centered && 'mx-auto')}>{subtitle}</p>
      )}
    </div>
  );
}
