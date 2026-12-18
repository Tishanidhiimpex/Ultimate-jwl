import SectionHeading from '../../components/common/SectionHeading/SectionHeading';
import Button from '../../components/common/Button/Button';
import WhyChooseUs from '../../sections/home/WhyChooseUs/WhyChooseUs';
import { jewelryImage } from '../../utils/helpers';
import { SITE } from '../../constants/site';

const STATS = [
  { value: '25+', label: 'Years of Craft' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '100%', label: 'Certified Diamonds' },
];

export default function About() {
  return (
    <>
    {/* add  */}
      <section className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-[72px]">
          <img
            src={jewelryImage('1601121141461-9d6647bca1ed', 900, 1000)}
            alt="Our jewelry studio"
            className="aspect-[9/10] w-full object-cover"
          />
          <div>
            <SectionHeading align="left" eyebrow="Our Story" title={`About ${SITE.name}`} />
            <p className="mb-4 text-muted">
              What began as a small family workshop has grown into a studio of passionate gemologists and
              master jewelers. We source every diamond responsibly, select it by hand and set it with care.
            </p>
            <p className="mb-4 text-muted">
              Our promise is simple: honest pricing, exceptional quality and jewelry that becomes part of your
              family's story for generations.
            </p>
            <div className="mb-9 mt-8 flex gap-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <strong className="block font-heading text-[40px] font-medium text-accent">{s.value}</strong>
                  <span className="text-xs uppercase tracking-[0.14em]">{s.label}</span>
                </div>
              ))}
            </div>
            <Button to="/shop">Explore the Collection</Button>
          </div>
        </div>
      </section>
      <WhyChooseUs />
    </>
  );
}
