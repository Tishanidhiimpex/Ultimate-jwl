import { jewelryImage } from '../utils/helpers';

const SKU_PREFIX = {
  'engagement-rings': 'ER',
  'wedding-bands': 'WB',
  earrings: 'EA',
  necklaces: 'NK',
  bracelets: 'BR',
};

// Unsplash photo IDs per category (all verified jewelry photos)
const PHOTOS = {
  'engagement-rings': [
    '1598560917807-1bae44bd2be8',
    '1605100804763-247f67b3557e',
    '1603561591411-07134e71a2a9',
    '1602751584552-8ba73aad10e1',
  ],
  'wedding-bands': [
    '1543294001-f7cd5d7fb516',
    '1631982690223-8aa4be0a2497',
    '1608042314453-ae338d80c427',
    '1596944924616-7b38e7cfac36',
  ],
  earrings: [
    '1630019852942-f89202989a59',
    '1617038220319-276d3cfab638',
    '1608508644127-ba99d7732fee',
    '1617038260897-41a1f14a8ca0',
    '1535632066927-ab7c9ab60908',
  ],
  necklaces: [
    '1589128777073-263566ae5e4d',
    '1588444837495-c6cfeb53f32d',
    '1515562141207-7a88fb7ce338',
    '1599643478518-a784e5dc4c8f',
    '1611085583191-a3b181a88401',
    '1610694955371-d4a3e0ce4b52',
  ],
  bracelets: [
    '1573408301185-9146fe634ad0',
    '1611591437281-460bfbe1220a',
    '1602173574767-37ac01994b2a',
    '1633934542430-0905ccb5f050',
  ],
};

// Each product gets 4 photos from its category, starting at a different photo
const photoCounter = {};
const productImages = (category) => {
  const pool = PHOTOS[category];
  const start = photoCounter[category] ?? 0;
  photoCounter[category] = start + 1;
  return [0, 1, 2, 3].map((i) => jewelryImage(pool[(start + i) % pool.length], 800, 800));
};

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
  description:
    extra.description ??
    'Hand-finished by master jewelers using ethically sourced, certified diamonds. Each piece is inspected for brilliance, symmetry and comfort before it leaves our studio.',
  images: productImages(category),
});

export const PRODUCTS = [
  product(1, 'classic-solitaire-ring', 'Classic Solitaire Ring', 'engagement-rings', 2450, 'Platinum', { badge: 'Bestseller', reviews: 132, carat: 1.5 }),
  product(2, 'halo-oval-ring', 'Oval Halo Ring', 'engagement-rings', 3190, 'White Gold', { reviews: 87, carat: 1.8, shape: 'Oval' }),
  product(3, 'three-stone-ring', 'Three Stone Ring', 'engagement-rings', 3750, 'Yellow Gold', { badge: 'New', carat: 2.1, shape: 'Mixed', availability: 'In Stock' }),
  product(4, 'hidden-halo-pear-ring', 'Hidden Halo Pear Ring', 'engagement-rings', 2890, 'Rose Gold', { carat: 1.6, shape: 'Pear' }),
  product(5, 'eternity-band', 'Full Eternity Band', 'wedding-bands', 1890, 'Platinum', { badge: 'Bestseller', carat: 2.0, availability: 'In Stock' }),
  product(6, 'classic-comfort-band', 'Classic Comfort Fit Band', 'wedding-bands', 690, 'Yellow Gold', { carat: 0, availability: 'In Stock' }),
  product(7, 'diamond-stud-earrings', 'Diamond Stud Earrings', 'earrings', 1290, 'White Gold', { badge: 'Bestseller', reviews: 210, carat: 1.0, availability: 'In Stock' }),
  product(8, 'pave-hoop-earrings', 'Pavé Hoop Earrings', 'earrings', 980, 'Yellow Gold', { carat: 0.75 }),
  product(9, 'solitaire-pendant', 'Solitaire Pendant', 'necklaces', 1150, 'White Gold', { badge: 'New', carat: 0.9 }),
  product(10, 'tennis-necklace', 'Diamond Tennis Necklace', 'necklaces', 5400, 'Platinum', { carat: 8.0 }),
  product(11, 'tennis-bracelet', 'Diamond Tennis Bracelet', 'bracelets', 3200, 'White Gold', { reviews: 64, carat: 4.0, availability: 'In Stock' }),
  product(12, 'bangle-bracelet', 'Pavé Bangle Bracelet', 'bracelets', 1680, 'Rose Gold', { carat: 1.2 }),
];

export const getProductBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

// Ring sizes 4.0 – 10.0, and the categories that need a size before adding to the bag
export const RING_SIZES = Array.from({ length: 13 }, (_, i) => (4 + i * 0.5).toFixed(1));
export const SIZED_CATEGORIES = ['engagement-rings', 'wedding-bands'];
export const needsSize = (product) => SIZED_CATEGORIES.includes(product.category);

export const getProductsByCategory = (category) =>
  category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
