import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Icon from '../../components/common/Icon/Icon';

// Placeholder for About pages whose content isn't written yet (Education, Price Beat Program).
export default function ComingSoon({ eyebrow, title, accent }) {
  return (
    <div data-no-reveal className="theme-dark relative overflow-hidden bg-noir text-white">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <section className="container relative flex min-h-[60vh] flex-col items-center justify-center py-28 text-center">
        <Reveal variant="scale" className="grid h-16 w-16 place-items-center rounded-full border border-accent/50 text-accent">
          <Icon name="diamond" size={26} />
        </Reveal>
        <Reveal variant="fade" delay={150} className="mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
          <span className="h-px w-10 bg-accent" />
          {eyebrow}
          <span className="h-px w-10 bg-accent" />
        </Reveal>
        <SplitText as="h1" delay={250} className="mt-5 text-[clamp(44px,6vw,80px)] font-light leading-[1]" parts={[title, { t: accent, c: 'italic text-gold-shimmer' }]} />
        <Reveal as="p" variant="blur" delay={600} className="mt-6 max-w-md text-[16px] leading-relaxed text-white/60">
          This page is coming soon. In the meantime, our Diamond Specialists are happy to answer any question.
        </Reveal>
        <Reveal variant="up" delay={800} className="mt-10 flex flex-wrap justify-center gap-4">
          <LuxeButton to="/contact">Contact Us</LuxeButton>
          <LuxeButton to="/about" variant="ghost" arrow={false}>
            Our Story
          </LuxeButton>
        </Reveal>
      </section>
    </div>
  );
}
