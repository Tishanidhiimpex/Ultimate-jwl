import DiamondGuide, { Mark } from '../NaturalDiamonds/DiamondGuide';
import { SITE } from '../../constants/site';

const HERO = {
  title: 'Lab-grown diamonds in NYC, ',
  accent: 'on 47th Street',
  intro:
    "You can see and buy lab-grown diamonds at Ultimate Diamond, 19 West 47th Street, in New York's Diamond District. We have set lab-grown diamonds in engagement rings since 2019, and today about three of every four engagement rings we sell carry a lab-grown center stone. Book a free, no-pressure consultation and we will put lab-grown and natural diamonds side by side, with their grading reports, so you can decide with your own eyes.",
};

const QUESTIONS = [
  {
    q: 'Are lab-grown diamonds real diamonds?',
    a: [
      'Yes. A lab-grown diamond is carbon in the same crystal structure as a mined diamond, with the same hardness. The difference is where it formed: in a lab over a few weeks, instead of deep underground over billions of years. When we started offering them, the most common question at our counter was "Is it real?" The answer was yes then, and it is yes now.',
    ],
  },
  {
    q: 'Where can I see lab-grown diamonds in person in New York?',
    a: [
      'At our showroom on West 47th Street, between Fifth and Sixth Avenues. When you book, tell us the shape, size and budget you have in mind, and mention natural or lab-grown in your preferences if you want to compare the two. A specialist sits with you, puts the stones next to each other, walks you through the reports and lets you decide. We never pitch one over the other.',
      "Can't make it to Manhattan? We do the same thing on a video call and show you the diamonds up close, the way you would see them at the counter.",
    ],
  },
  {
    q: 'How can you tell a lab-grown diamond from a natural one?',
    a: [
      <>
        Not by eye. Gem labs use specialized instruments to tell them apart, which is why the paperwork matters. Our{' '}
        <Mark to="/policies/diamond-standards">Diamond Standards</Mark> say we state clearly whether a diamond is natural or lab-grown, and we never substitute
        one for the other. When applicable, a center stone comes with grading from an independent lab such as GIA or IGI, and we record the
        report number and any laser inscription on your order.
      </>,
    ],
  },
  {
    q: 'What does a lab-grown engagement ring cost?',
    a: [
      "The stone sets most of the price: shape, carat weight, color, clarity and cut. The setting and metal come next. For a national picture, The Knot's latest Real Weddings Study found that couples who chose a lab-grown center stone in 2025 averaged 2.0 carats and spent $4,300 on the ring. Couples who chose natural averaged 1.6 carats and $7,000.",
      <>
        Bring your budget to the consultation and we will show you what it buys in lab-grown and in natural. If you find the identical
        diamond for less at a reputable seller (same grading lab, same report number, in stock), our{' '}
        <Mark to="/price-beat-program">Price Beat Program</Mark> beats it.
      </>,
    ],
  },
  {
    q: 'Should I choose lab-grown or natural?',
    a: [
      <>
        That is your call, and we will not make it for you. The national numbers above show one pattern: lab-grown buyers ended up with
        larger stones on smaller budgets. Plenty of couples ask for natural and nothing else, and natural has a market of its own. Look at
        both side by side and decide with the reports in your hand. Our <Mark to="/natural-diamonds">natural diamonds</Mark> page covers the
        other half.
      </>,
    ],
  },
  {
    q: 'Which shapes and settings can I choose?',
    a: [
      'Round, oval, cushion, emerald, pear, princess, radiant, marquise, asscher and heart. Settings include solitaires, hidden halos, three-stone rings and split shanks. If you have something else in mind, we design around your idea: you share a design or a photo, we show you renderings, and the ring is finished by hand, made once, only for you. Custom and made-to-order pieces are final sale, so see it first and confirm your ring size with us before you order.',
    ],
  },
];

const INCLUDED = {
  title: 'What comes with a lab-grown engagement ring from',
  accent: 'Ultimate Diamond?',
  items: [
    'A grading report from an independent lab, when applicable, with the report number on your order',
    'A ring box and a statement of value',
    'A lifetime warranty against manufacturing defects in the metalwork and setting',
    'Free cleaning, stone tightening and inspection for the life of the ring',
    'One free resize within 90 days of delivery, when the ring allows it',
    'Insured FedEx shipping with adult signature, or pickup at the showroom',
  ],
};

const AFTER = [
  {
    q: 'Do you sell lab-grown diamonds in sterling silver or 10k gold?',
    a: [
      <>
        Our sister brand does. Ateila sets lab-grown diamonds in tarnish-resistant sterling silver and solid 10k gold. Studs from $225,
        tennis bracelets from $1,000. Visit <Mark href={SITE.sisterBrand.url}>ateila.com</Mark>.
      </>,
    ],
  },
];

const NOTE = (
  <>
    <span className="not-italic text-white">Further reading:</span> <Mark to="/journal/how-lab-grown-changed-the-oldest-jeweler-on-47th-street">How lab-grown changed the oldest jeweler on 47th Street</Mark>, from
    our journal.
  </>
);

export default function LabGrownDiamonds() {
  return <DiamondGuide hero={HERO} questions={QUESTIONS} included={INCLUDED} after={AFTER} note={NOTE} />;
}
