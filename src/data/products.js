import { PRODUCT_PHOTOS } from './photos';

const SKU_PREFIX = {
  'engagement-rings': 'ER',
  'wedding-bands': 'WB',
  earrings: 'EA',
  necklaces: 'NK',
  bracelets: 'BR',
};

// Filter options (shop page). Metal values are CSS backgrounds for the little swatch.
export const METAL_COLORS = {
  '14k Yellow Gold': '#d4af61',
  '14k White Gold': '#e8e6e1',
  Platinum: '#d9d9dc',
  '14k Rose Gold': '#e2a98f',
  Silver: '#c9cbd0',
  '18k Yellow Gold': '#d4af61',
  '14k Two Tone': 'linear-gradient(135deg, #d4af61 50%, #e8e6e1 50%)',
  '18k White Gold': '#e8e6e1',
  '18k Two Tone': 'linear-gradient(135deg, #d4af61 50%, #e8e6e1 50%)',
  '9k White Gold - 14k White Gold': '#e8e6e1',
  '14k Yellow Gold - Platinum': 'linear-gradient(135deg, #d4af61 50%, #d9d9dc 50%)',
  '14k White Gold - Platinum': 'linear-gradient(135deg, #e8e6e1 50%, #d9d9dc 50%)',
  '18k Yellow Gold - Platinum': 'linear-gradient(135deg, #d4af61 50%, #d9d9dc 50%)',
  '18k Rose Gold': '#e2a98f',
};

export const SETTING_TYPES = ['Prong', 'Bezel', 'U Prong', 'Half Bezel', 'Channel', 'Bezel - Prong', 'Micro Pavé', 'Flush', 'Half Bezel - Prong'];

export const SHAPE_OPTIONS = [
  'Radiant', 'Round', 'Mix', 'Pear', 'Asscher', 'Emerald', 'Oval', 'Antique Cushion', 'Cushion Brilliant', 'Marquise',
  'Cushion', 'Step Marquise', 'Octagon', 'Cushion Modified', 'Antique Marquise', 'Square Emerald', 'Baguette', 'Princess',
  'Heart', 'Trillion', 'Kite', 'Shield', 'Bullet', 'Triangle', 'Half Moon', 'Horse Head', 'Octagon H&A', 'Rose Cut',
  'Marquise Modified',
];

export const CERTIFICATES = ['IGI', 'GIA', 'GCAL', 'Non Cert'];

const product = (id, slug, name, category, price, metal, extra = {}) => ({
  id,
  slug,
  name,
  category,
  price,
  metal,
  sku: `${SKU_PREFIX[category]}-${metal.replace(/[^A-Z]/g, '')}-${String(id).padStart(4, '0')}`,
  carat: extra.carat ?? 1.0,
  shape: extra.shape ?? 'Round',
  clarity: extra.clarity ?? 'VS1',
  color: extra.color ?? 'F',
  certificate: extra.certificate ?? 'IGI',
  availability: extra.availability ?? 'Made to Order',
  rating: extra.rating ?? 4.8,
  reviews: extra.reviews ?? 24,
  badge: extra.badge ?? null,
  style: extra.style ?? null,
  setting: extra.setting ?? 'Prong',
  description:
    extra.description ??
    'Hand-finished by master jewelers using ethically sourced, certified diamonds. Each piece is inspected for brilliance, symmetry and comfort before it leaves our studio.',
  // Photos on a black background, see data/photos.js
  images: PRODUCT_PHOTOS[id] ?? [],
});

export const PRODUCTS = [
  product(1, 'classic-solitaire-ring', 'Classic Solitaire Ring', 'engagement-rings', 2450, 'Platinum', { badge: 'Bestseller', reviews: 132, carat: 1.5, style: 'solitaire', setting: 'Prong', certificate: 'GIA' }),
  product(2, 'halo-oval-ring', 'Oval Halo Ring', 'engagement-rings', 3190, '14k White Gold', { reviews: 87, carat: 1.8, shape: 'Oval', style: 'halo', setting: 'Micro Pavé', certificate: 'IGI' }),
  product(3, 'three-stone-ring', 'Three Stone Ring', 'engagement-rings', 3750, '18k Yellow Gold', { badge: 'New', carat: 2.1, shape: 'Emerald', availability: 'In Stock', style: 'cocktail', setting: 'U Prong', certificate: 'GIA' }),
  product(4, 'hidden-halo-pear-ring', 'Hidden Halo Pear Ring', 'engagement-rings', 2890, '14k Rose Gold', { carat: 1.6, shape: 'Pear', style: 'halo', setting: 'Half Bezel', certificate: 'IGI' }),
  product(5, 'eternity-band', 'Full Eternity Band', 'wedding-bands', 1890, 'Platinum', { badge: 'Bestseller', carat: 2.0, availability: 'In Stock', style: 'stackable', setting: 'Channel', certificate: 'GIA' }),
  product(6, 'classic-comfort-band', 'Classic Comfort Fit Band', 'wedding-bands', 690, '14k Yellow Gold', { carat: 0, availability: 'In Stock', style: 'stackable', setting: 'Flush', certificate: 'Non Cert' }),
  product(7, 'diamond-stud-earrings', 'Diamond Stud Earrings', 'earrings', 1290, '18k White Gold', { badge: 'Bestseller', reviews: 210, carat: 1.0, availability: 'In Stock', shape: 'Round', setting: 'Prong', certificate: 'IGI' }),
  product(8, 'pave-hoop-earrings', 'Pavé Hoop Earrings', 'earrings', 980, '14k Yellow Gold', { carat: 0.75, setting: 'Micro Pavé', certificate: 'IGI' }),
  product(9, 'solitaire-pendant', 'Solitaire Pendant', 'necklaces', 1150, '14k White Gold', { badge: 'New', carat: 0.9, setting: 'Bezel', certificate: 'GCAL' }),
  product(10, 'tennis-necklace', 'Diamond Tennis Necklace', 'necklaces', 5400, 'Platinum', { carat: 8.0, shape: 'Round', setting: 'Prong', certificate: 'GIA' }),
  product(11, 'tennis-bracelet', 'Diamond Tennis Bracelet', 'bracelets', 3200, '18k White Gold', { reviews: 64, carat: 4.0, availability: 'In Stock', setting: 'Prong', certificate: 'IGI' }),
  product(12, 'bangle-bracelet', 'Pavé Bangle Bracelet', 'bracelets', 1680, '18k Rose Gold', { carat: 1.2, shape: 'Round', setting: 'Micro Pavé', certificate: 'GCAL' }),
  // Ring styles
  product(13, 'pave-emerald-solitaire', 'Pavé Emerald Cut Solitaire', 'engagement-rings', 2990, '18k Yellow Gold', { carat: 1.4, shape: 'Emerald', style: 'solitaire', availability: 'In Stock', setting: 'Prong', certificate: 'GIA' }),
  product(14, 'bezel-solitaire-ring', 'Bezel Set Solitaire', 'engagement-rings', 1950, '14k White Gold', { carat: 1.0, style: 'solitaire', setting: 'Bezel', certificate: 'IGI' }),
  product(15, 'cushion-halo-ring', 'Cushion Halo Ring', 'engagement-rings', 3450, '18k Rose Gold', { carat: 1.7, shape: 'Cushion', style: 'halo', availability: 'In Stock', setting: 'Prong', certificate: 'GIA' }),
  product(16, 'double-halo-ring', 'Double Halo Ring', 'engagement-rings', 4200, 'Platinum', { carat: 2.0, style: 'halo', shape: 'Cushion Brilliant', setting: 'Micro Pavé', certificate: 'GIA' }),
  product(17, 'split-shank-halo-ring', 'Split Shank Halo Ring', 'engagement-rings', 3650, '14k Two Tone', { badge: 'New', carat: 1.5, style: 'split-shank', setting: 'Micro Pavé', certificate: 'IGI' }),
  product(18, 'twisted-split-shank-ring', 'Twisted Split Shank Ring', 'engagement-rings', 2750, '14k Yellow Gold', { carat: 1.2, shape: 'Oval', style: 'split-shank', availability: 'In Stock', setting: 'U Prong', certificate: 'GCAL' }),
  product(19, 'marquise-split-shank-ring', 'Marquise Split Shank Ring', 'engagement-rings', 3990, 'Platinum', { carat: 1.9, shape: 'Marquise', style: 'split-shank', setting: 'Half Bezel - Prong', certificate: 'GIA' }),
  product(20, 'vintage-cluster-ring', 'Vintage Cluster Ring', 'engagement-rings', 2380, '18k Yellow Gold', { carat: 1.3, shape: 'Marquise', style: 'vintage', setting: 'Prong', certificate: 'Non Cert' }),
  product(21, 'milgrain-vintage-ring', 'Milgrain Vintage Ring', 'engagement-rings', 3100, 'Platinum', { carat: 1.5, shape: 'Asscher', style: 'vintage', setting: 'Bezel', certificate: 'GIA' }),
  product(22, 'art-deco-emerald-ring', 'Art Deco Emerald Ring', 'engagement-rings', 4450, '18k White Gold', { carat: 2.2, shape: 'Emerald', style: 'vintage', availability: 'In Stock', setting: 'Half Bezel', certificate: 'IGI' }),
  product(23, 'stackable-pave-bands', 'Stackable Pavé Band Set', 'wedding-bands', 1490, '14k Yellow Gold', { carat: 0.6, style: 'stackable', availability: 'In Stock', setting: 'Micro Pavé', certificate: 'IGI' }),
  product(24, 'blossom-cocktail-ring', 'Blossom Cocktail Ring', 'engagement-rings', 3890, '18k White Gold', { badge: 'New', carat: 2.4, shape: 'Pear', style: 'cocktail', setting: 'Bezel - Prong', certificate: 'GCAL' }),
  product(25, 'statement-emerald-ring', 'Statement Emerald Cut Ring', 'engagement-rings', 5200, '18k Yellow Gold - Platinum', { carat: 3.0, shape: 'Emerald', style: 'cocktail', setting: 'Bezel', certificate: 'GIA' }),
  // Round rings
  product(26, '3-07-ct-round-solitaire-ring-724', '3.07 ct Round Solitaire Ring', 'engagement-rings', 5750, '14k Yellow Gold', { carat: 3.07, shape: 'Round', style: 'solitaire', setting: 'Prong', certificate: 'IGI' }),
  product(27, '4-11-ct-round-solitaire-ring-754', '4.11 ct Round Solitaire Ring', 'engagement-rings', 7250, '14k White Gold', { carat: 4.11, shape: 'Round', style: 'solitaire', setting: 'Prong', certificate: 'IGI' }),
  product(28, '1-ct-round-solitaire-ring-800', '1 ct Round Solitaire Ring', 'engagement-rings', 3000, '14k Yellow Gold', { carat: 1, shape: 'Round', style: 'solitaire', setting: 'Prong', certificate: 'IGI' }),
  product(29, '2-49-ct-round-hidden-halo-ring-918', '2.49 ct Round Hidden Halo Ring', 'engagement-rings', 3500, '14k Yellow Gold', { carat: 2.49, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(30, '1-54-ct-round-3-stones-ring-1201', '1.54 ct Round 3 Stones Ring', 'engagement-rings', 2350, '14k White Gold', { carat: 1.54, shape: 'Round', style: 'cocktail', setting: 'Prong', certificate: 'IGI' }),
  product(31, '1-48-ct-round-3-stones-ring-1202', '1.48 ct Round 3 Stones Ring', 'engagement-rings', 2350, '14k White Gold', { carat: 1.48, shape: 'Round', style: 'cocktail', setting: 'Prong', certificate: 'IGI' }),
  product(32, '2-03-ct-round-3-stones-ring-1239', '2.03 ct Round 3 Stones Ring', 'engagement-rings', 3200, '14k White Gold', { carat: 2.03, shape: 'Round', style: 'cocktail', setting: 'Prong', certificate: 'IGI' }),
  product(33, '2-ct-round-3-stones-ring-1271', '2 ct Round 3 Stones Ring', 'engagement-rings', 3000, '14k White Gold', { carat: 2, shape: 'Round', style: 'cocktail', setting: 'Prong', certificate: 'IGI' }),
  product(34, '1-56-ct-round-hidden-halo-ring-1291', '1.56 ct Round Hidden Halo Ring', 'engagement-rings', 3000, '14k White Gold', { carat: 1.56, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(35, '3-02-ct-round-hidden-halo-ring-1387', '3.02 ct Round Hidden Halo Ring', 'engagement-rings', 3700, '14k White Gold', { carat: 3.02, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(36, '5-11-ct-round-solitaire-ring-1412', '5.11 ct Round Solitaire Ring', 'engagement-rings', 8950, '14k White Gold', { carat: 5.11, shape: 'Round', style: 'solitaire', setting: 'Prong', certificate: 'IGI' }),
  product(37, '5-22-ct-round-hidden-halo-ring-1458', '5.22 ct Round Hidden Halo Ring', 'engagement-rings', 8000, '14k White Gold', { carat: 5.22, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(38, '1-61-ct-round-hidden-halo-ring-1459', '1.61 ct Round Hidden Halo Ring', 'engagement-rings', 3200, '14k White Gold', { carat: 1.61, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(39, '2-11-ct-round-hidden-halo-ring-1464', '2.11 ct Round Hidden Halo Ring', 'engagement-rings', 4050, '14k White Gold', { carat: 2.11, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(40, '1-5-ct-round-solitaire-ring-1468', '1.5 ct Round Solitaire Ring', 'engagement-rings', 3000, '14k Yellow Gold', { carat: 1.5, shape: 'Round', style: 'solitaire', setting: 'Prong', certificate: 'IGI' }),
  product(41, '5-25-ct-round-hidden-halo-ring-1478', '5.25 ct Round Hidden Halo Ring', 'engagement-rings', 8950, '14k Yellow Gold', { carat: 5.25, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(42, '3-2-ct-round-hidden-halo-ring-1494', '3.2 ct Round Hidden Halo Ring', 'engagement-rings', 4350, '14k White Gold', { carat: 3.2, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(43, '2-16-ct-round-hidden-halo-ring-1495', '2.16 ct Round Hidden Halo Ring', 'engagement-rings', 3400, '14k Yellow Gold', { carat: 2.16, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(44, '5-08-ct-round-solitaire-ring-1503', '5.08 ct Round Solitaire Ring', 'engagement-rings', 8000, '14k Yellow Gold', { carat: 5.08, shape: 'Round', style: 'solitaire', setting: 'Prong', certificate: 'IGI' }),
  product(45, '0-79-ct-round-special-ring-1505', '0.79 ct Round Special Ring', 'engagement-rings', 3200, '18k Yellow Gold', { carat: 0.79, shape: 'Round', style: 'cocktail', setting: 'Prong', certificate: 'IGI' }),
  product(46, '1-59-ct-round-hidden-halo-ring-1529', '1.59 ct Round Hidden Halo Ring', 'engagement-rings', 3200, '14k Yellow Gold', { carat: 1.59, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
  product(47, '1-12-ct-round-hidden-halo-ring-1530', '1.12 ct Round Hidden Halo Ring', 'engagement-rings', 2750, '14k White Gold', { carat: 1.12, shape: 'Round', style: 'halo', setting: 'Prong', certificate: 'IGI' }),
];

export const getProductBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

// Ring sizes 4.0 – 10.0, and the categories that need a size before adding to the bag
export const RING_SIZES = Array.from({ length: 13 }, (_, i) => (4 + i * 0.5).toFixed(1));
export const SIZED_CATEGORIES = ['engagement-rings', 'wedding-bands'];
export const needsSize = (product) => SIZED_CATEGORIES.includes(product.category);

export const getProductsByCategory = (category) =>
  category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;

export const getProductsByStyle = (style) => PRODUCTS.filter((p) => p.style === style);
