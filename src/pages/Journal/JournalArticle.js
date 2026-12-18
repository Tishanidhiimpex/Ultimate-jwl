import { Link, useParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import Sparkles from '../../components/motion/Sparkles';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import useScrollFx from '../../components/motion/useScrollFx';
import { JOURNAL_ARTICLES, getArticle } from '../../data/journal';
import NotFound from '../NotFound/NotFound';
import { ArticleCard, AskInPerson } from './Journal';

// One journal article. The full text is not written yet, so the page shows the story's header,
// its summary and other stories.
export default function JournalArticle() {
  const { slug } = useParams();
  const article = getArticle(slug);

  // Photo drifts slower than the page (parallax) and fades as you scroll past
  const hero = useScrollFx((el, rect) => {
    const p = Math.min(1, Math.max(0, -rect.top / rect.height));
    el.style.setProperty('--ap', p.toFixed(3));
  });

  if (!article) return <NotFound />;
  const more = JOURNAL_ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <div data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <section ref={hero} onMouseMove={trackSpot} className="relative flex min-h-[78vh] items-end overflow-hidden">
        <div className="absolute inset-0 [transform:translate3d(0,calc(var(--ap,0)*120px),0)_scale(calc(1+var(--ap,0)*0.08))]">
          <img src={article.image} alt="" className="h-full w-full animate-hero-zoom object-cover motion-reduce:animate-none" />
        </div>
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #0a0a0a 0%, ${article.tint}cc 35%, transparent 80%)` }} />
        <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.14, 560) }} />
        <Sparkles
          always
          spots={[
            { x: 48, y: 24, size: 22, delay: 600 },
            { x: 58, y: 36, size: 14, delay: 1500 },
            { x: 44, y: 44, size: 16, delay: 2400 },
          ]}
        />

        <div className="container relative pb-14 pt-40 [opacity:calc(1-var(--ap,0)*1.4)]">
          <Reveal variant="fade" delay={300}>
            <Link to="/journal" className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 hover:text-champagne">
              <Icon name="chevronLeft" size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
              Journal
            </Link>
          </Reveal>
          <Reveal variant="fade" delay={450} className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/75">
            <span className="text-accent">{article.category}</span> · {article.minutes} min read
          </Reveal>
          <SplitText as="h1" delay={550} className="mt-4 max-w-3xl text-[clamp(38px,5.4vw,76px)] font-light leading-[1.03]" parts={[article.title]} />
        </div>
      </section>

      <section className="container py-16 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <Reveal as="p" variant="blur" className="font-heading text-[clamp(22px,2.4vw,30px)] font-light italic leading-snug text-champagne">
            {article.excerpt}
          </Reveal>
          <Reveal variant="clip-x" duration={1200} className="mt-10 h-px">
            <span className="block h-full w-full bg-gradient-to-r from-accent to-transparent" />
          </Reveal>
          <Reveal variant="up" delay={150}>
            <div onMouseMove={trackSpot} className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-noir-50 p-8">
              <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.1) }} />
              <p className="relative text-[16px] leading-relaxed text-white/70">
                The full story is on its way. In the meantime, a specialist at 19 West 47th Street is happy to talk it through with you, in
                the showroom or by video.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {more.length > 0 && (
        <section className="container">
          <div className="mx-auto max-w-5xl">
            <Reveal variant="fade" className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
              More from the journal
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {more.map((a, i) => (
                <ArticleCard key={a.slug} article={a} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AskInPerson />
    </div>
  );
}
