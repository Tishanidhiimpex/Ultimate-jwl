import { jewelryImage } from '../utils/helpers';

export const CATEGORIES = [
  { slug: 'engagement-rings', name: 'Engagement Rings', image: jewelryImage('1605100804763-247f67b3557e', 1000, 1000) },
  { slug: 'wedding-bands', name: 'Wedding Bands', image: jewelryImage('1543294001-f7cd5d7fb516', 1000, 1000) },
  { slug: 'earrings', name: 'Earrings', image: jewelryImage('1617038220319-276d3cfab638', 1000, 1000) },
  { slug: 'necklaces', name: 'Necklaces', image: jewelryImage('1599643478518-a784e5dc4c8f', 1000, 1000) },
  { slug: 'bracelets', name: 'Bracelets', image: jewelryImage('1611591437281-460bfbe1220a', 1000, 1000) },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);

// Diamond shapes: `path` is an SVG outline drawn in a 48×48 box.
// To add a shape, just add a new line here — the slider adapts automatically.
export const DIAMOND_SHAPES = [
  { name: 'Round', path: 'M24 6a18 18 0 1 0 0 36a18 18 0 1 0 0-36z' },
  { name: 'Princess', path: 'M7 7h34v34H7z' },
  { name: 'Oval', path: 'M24 5a13 19 0 1 0 0 38a13 19 0 1 0 0-38z' },
  { name: 'Emerald', path: 'M15 5h18l6 6v26l-6 6H15l-6-6V11z' },
  { name: 'Cushion', path: 'M17 7h14a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H17A10 10 0 0 1 7 31V17A10 10 0 0 1 17 7z' },
  { name: 'Pear', path: 'M24 4c8 10 14 18 14 25a14 14 0 0 1-28 0c0-7 6-15 14-25z' },
  { name: 'Marquise', path: 'M24 3c10 8 13 15 13 21s-3 13-13 21C14 37 11 30 11 24s3-13 13-21z' },
  { name: 'Heart', path: 'M24 42S6 31 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z' },
  { name: 'Radiant', path: 'M13 7h22l6 6v22l-6 6H13l-6-6V13z' },
  { name: 'Asscher', path: 'M16 6h16l10 10v16L32 42H16L6 32V16z' },
  { name: 'Trillion', path: 'M24 6l18 32H6z' },
  { name: 'Baguette', path: 'M15 5h18v38H15z' },
];
