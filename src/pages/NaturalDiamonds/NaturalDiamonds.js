import DiamondGuide, { Mark } from './DiamondGuide';

const HERO = {
  title: 'Natural diamonds in NYC, ',
  accent: 'from 47th Street',
  intro:
    "Ultimate Diamond has sold natural diamonds in New York's Diamond District since 1959, and for our first sixty years we sold nothing else. Today you can buy a natural diamond from us loose or set in an engagement ring, compare it side by side with others, and check its grading report yourself. Book a free, no-pressure consultation at 19 West 47th Street, or meet us by video.",
};

const QUESTIONS = [
  {
    q: 'What is a natural diamond?',
    a: [
      'A natural diamond formed deep underground over billions of years and was mined. Every one is graded on the same four points. Color runs from D, colorless, toward Z, light yellow or brown, and each grade is set by comparing the stone to a master set. Clarity runs from Flawless to Included and describes the tiny crystals, lines or clouds that formed inside the diamond as it grew; most are invisible to the eye. Cut runs from Excellent to Poor and decides how much brightness, fire and sparkle you see. Carat is weight: one carat is 200 milligrams.',
    ],
  },
  {
    q: 'Where can I buy natural diamonds in NYC?',
    a: [
      <>
        On West 47th Street between Fifth and Sixth Avenues, New York's Diamond District. In 2020 the district was home to more than 2,600
        businesses. We are at number 19, open seven days a week. Our <Mark>Diamond District guide</Mark> covers how to get here and how to
        shop the block.
      </>,
    ],
  },
  {
    q: 'Can I buy a loose natural diamond?',
    a: [
      'Yes. You can choose the diamond first and then pick or design the setting, or start from a ring you like and choose the stone for it. When we ship a loose diamond, it travels in a protective stone case, insured to its declared value, with an adult signature required. A special-order center stone is final sale, so see it in the showroom or on a video call before you commit.',
    ],
  },
  {
    q: "How do I check a natural diamond's grading report?",
    a: [
      "Start with the report number and look it up on the lab's own website. GIA reports also carry a QR code you can scan. The report lists the shape, measurements, carat weight, color and clarity, and on many reports the cut grade, plus polish, symmetry, fluorescence and any laser inscription. Ask to see the inscription under magnification and match it to the report. When applicable, our center stones come with grading from an independent lab such as GIA or IGI, and we record the report number and inscription on your order.",
    ],
  },
  {
    q: 'Why can two diamonds with the same grades look different?',
    a: [
      'Because the report does not show everything. Some diamonds carry a brown, honey or milky tone that can make a stone look muddy, yellowish or cloudy in person, and those tones are not shown on a GIA or IGI report. Fluorescence matters too. Most of the time it changes nothing you can see; in rare cases strong fluorescence makes a diamond look hazy. That is why we put stones side by side before anyone buys.',
    ],
  },
  {
    q: 'What does a natural diamond engagement ring cost?',
    a: [
      "The stone sets most of the price. Couples who chose a natural center stone in 2025 averaged 1.6 carats and spent $7,000 on the ring, according to The Knot's latest Real Weddings Study. Bring your budget and we will show you what it buys.",
      <>
        We go further than a price match. Under our <Mark to="/price-beat-program">Price Beat Program</Mark>, if a reputable seller has the
        identical diamond in stock for less, with the same grading lab and the same report number, we beat the price. Ask before you buy or
        within 14 days after.
      </>,
    ],
  },
  {
    q: 'Should I choose natural or lab-grown?',
    a: [
      <>
        Your call. Plenty of couples come in asking for natural and nothing else, and they do not change their minds. Others want the
        larger stone a lab-grown budget can reach. We sell both, we never substitute one for the other, and we will show you both if you
        ask. See our <Mark to="/lab-grown-diamonds">lab-grown diamonds</Mark> page for the other side.
      </>,
    ],
  },
];

const INCLUDED = {
  title: 'What comes with a natural diamond from',
  accent: 'Ultimate Diamond?',
  items: [
    'A grading report from an independent lab, when applicable, with the report number on your order',
    'With an engagement ring: a ring box and a statement of value',
    'A lifetime warranty against manufacturing defects in the metalwork and setting',
    'Free cleaning, stone tightening and inspection for the life of the piece',
    'One free resize within 90 days of delivery, when the ring allows it',
    'Insured FedEx shipping with adult signature, or pickup at the showroom within 90 days of your order',
  ],
};

const PREPARE = {
  q: 'How should I prepare for a natural diamond appointment?',
  a: 'Know your budget range, your preferred shape and a rough carat size, and tell us when you book. If you have a ring design in mind, bring photos. If you are buying for a proposal, tell us your timeline: our booking form asks whether you want the ring within a month, within three months, or on a flexible schedule.',
};

export default function NaturalDiamonds() {
  return <DiamondGuide hero={HERO} questions={QUESTIONS} included={INCLUDED} prepare={PREPARE} />;
}
