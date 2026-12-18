import { CATEGORY_PHOTOS, RING_STYLE_PHOTOS } from './photos';

export const CATEGORIES = [
  { slug: 'engagement-rings', name: 'Engagement Rings', image: CATEGORY_PHOTOS['engagement-rings'][0], description: 'Solitaires, halos and three-stone designs set with certified diamonds, made for the moment you ask.' },
  { slug: 'wedding-bands', name: 'Wedding Bands', image: CATEGORY_PHOTOS['wedding-bands'][0], description: 'Classic, eternity and diamond bands crafted to be worn every day, for a lifetime.' },
  { slug: 'earrings', name: 'Earrings', image: CATEGORY_PHOTOS['earrings'][0], description: 'Diamond studs, hoops and drops that add a quiet sparkle to every look.' },
  { slug: 'necklaces', name: 'Necklaces', image: CATEGORY_PHOTOS['necklaces'][0], description: 'Solitaire pendants and tennis necklaces designed to sit beautifully close to the heart.' },
  { slug: 'bracelets', name: 'Bracelets', image: CATEGORY_PHOTOS['bracelets'][0], description: 'Tennis bracelets and pavé bangles that catch the light with every movement.' },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);

// Diamond shapes: `path` is a plain outline in a 48×48 box. The shaded stone icons are drawn by
// components/common/ShapeIcon from the shape name (a new shape needs a cut there too).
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

// Engagement ring styles (home "Shop By Ring Style" + /ring-styles/:style page)
export const RING_STYLES = [
  { slug: 'solitaire', name: 'Solitaire', text: 'One stone, pure elegance', image: RING_STYLE_PHOTOS['solitaire'][0], description: 'A single brilliant diamond on a clean band — the timeless choice that lets the stone speak for itself.' },
  { slug: 'halo', name: 'Halo', text: 'A circle of extra sparkle', image: RING_STYLE_PHOTOS['halo'][0], description: 'A frame of smaller diamonds around the centre stone adds brilliance and makes it look even larger.' },
  { slug: 'split-shank', name: 'Split Shank', text: 'A band that parts in two', image: RING_STYLE_PHOTOS['split-shank'][0], description: 'The band divides as it reaches the centre stone, creating an open, dramatic and modern silhouette.' },
  { slug: 'vintage', name: 'Vintage', text: 'Timeless, detailed charm', image: RING_STYLE_PHOTOS['vintage'][0], description: 'Milgrain edges, filigree and clustered stones inspired by the romance of the Art Deco and Edwardian eras.' },
  { slug: 'stackable', name: 'Stackable', text: 'Mix, match & layer', image: RING_STYLE_PHOTOS['stackable'][0], description: 'Slim, sparkling bands designed to be worn together — stack them with your engagement ring or on their own.' },
  { slug: 'cocktail', name: 'Cocktail', text: 'Bold statement stones', image: RING_STYLE_PHOTOS['cocktail'][0], description: 'Larger, bolder designs with standout stones for the moments you want your ring to be noticed.' },
];

export const getRingStyle = (slug) => RING_STYLES.find((s) => s.slug === slug);
