import { CATEGORY_PHOTOS, RING_STYLE_PHOTOS } from './photos';

export const CATEGORIES = [
  { slug: 'engagement-rings', name: 'Engagement Rings', image: CATEGORY_PHOTOS['engagement-rings'][0], description: 'Solitaires, halos and three-stone designs set with certified diamonds, made for the moment you ask.' },
  { slug: 'wedding-bands', name: 'Wedding Bands', image: CATEGORY_PHOTOS['wedding-bands'][0], description: 'Classic, eternity and diamond bands crafted to be worn every day, for a lifetime.' },
  { slug: 'earrings', name: 'Earrings', image: CATEGORY_PHOTOS['earrings'][0], description: 'Diamond studs, hoops and drops that add a quiet sparkle to every look.' },
  { slug: 'necklaces', name: 'Necklaces', image: CATEGORY_PHOTOS['necklaces'][0], description: 'Solitaire pendants and tennis necklaces designed to sit beautifully close to the heart.' },
  { slug: 'bracelets', name: 'Bracelets', image: CATEGORY_PHOTOS['bracelets'][0], description: 'Tennis bracelets and pavé bangles that catch the light with every movement.' },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);

// Shop pages that gather several categories (/shop/rings: engagement rings and wedding bands together).
// They are not in CATEGORIES, so they get no tab of their own on the main shop page.
export const COLLECTIONS = [
  {
    slug: 'rings',
    name: 'Rings',
    image: CATEGORY_PHOTOS['engagement-rings'][0],
    description: 'Every ring in one place: engagement rings, wedding bands and anniversary rings, set with certified diamonds.',
    categories: ['engagement-rings', 'wedding-bands'],
  },
];

/** A shop page by its slug: a category, or a collection of categories. */
export const getShopPage = (slug) => getCategory(slug) || COLLECTIONS.find((c) => c.slug === slug);

// Types inside a category (/shop/necklaces/riviera): the tabs under a category title and the
// Jewelry menu columns. A piece belongs to a type when its name, style or setting matches `match`
// (and not `not`); to add a type, add a line here.
const type = (name, match, not) => ({ slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), name, match, not });
export const CATEGORY_TYPES = {
  rings: [
    type('Hidden Halo', /hidden halo/, /semi.hidden/),
    type('Eternity Band', /eternity/, /half eternity/),
    type('3 Stones', /\b3 ?stones?|three stone/, /halo|diamond ?shank/),
    type('Solitaire', /solitaire/, /diamond ?shank/),
    type('Special', /special/),
    type('Split Shank', /split/),
    type('Solitaire Diamond Shank', /solitaire diamond ?shank/),
    type('5 Stones', /\b5 ?stones?|five stone/),
    type('3 Stones Halo', /\b3 ?stones? halo|three stone halo/),
    type('Half Eternity', /half eternity/),
    type('Halo', /halo/, /hidden|stones? halo/),
    type('Semi Hidden Halo', /semi.hidden/),
    type('3 Stone Diamond Shank', /\b3 ?stones? diamond ?shank/),
    type('3/4 Band', /3\/4|three.quarter/),
  ],
  earrings: [
    type('Hanging', /hanging|drop/),
    type('Hoops', /hoop/, /c hoop|omega|huggie/),
    type('Studs', /stud/, /halo/),
    type('Huggies', /huggie/),
    type('Martini', /martini/),
    type('C Hoops', /c hoop/),
    type('Special', /special/),
    type('Crawler', /crawler|climber/),
    type('Omega Hoops', /omega/),
    type('Halo Studs', /halo stud/),
    type('Symbol', /symbol/),
    type('3/4 Band', /3\/4|three.quarter/),
    type('Lariat', /lariat/),
    type('3 Stones', /\b3 ?stones?|three stone/),
  ],
  necklaces: [
    type('Riviera', /riviera/),
    type('Tennis', /tennis/, /station/),
    type('Pendant', /pendant/),
    type('Station', /station/, /station line|double strand/),
    type('Special', /special/),
    type('Lariat', /lariat/),
    type('Station Line Tennis', /station line/),
    type('Solitaire', /solitaire/),
    type('Double Strand Station', /double strand/),
  ],
  bracelets: [
    type('Tennis', /tennis/, /station/),
    type('Bangles', /bangle/),
    type('Station Line Tennis', /station line/),
    type('Station', /station/, /station line/),
    type('Special', /special/),
    type('Riviera', /riviera/),
  ],
};

export const getCategoryType = (category, slug) => CATEGORY_TYPES[category]?.find((t) => t.slug === slug);

/** Whether a product is of this type (see CATEGORY_TYPES). */
export const isOfType = (product, t) => {
  const text = `${product.name} ${product.style || ''} ${product.setting || ''}`.toLowerCase();
  return t.match.test(text) && !(t.not && t.not.test(text));
};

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
