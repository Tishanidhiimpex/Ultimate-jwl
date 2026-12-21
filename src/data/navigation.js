import { SITE } from '../constants/site';

import { CATEGORY_TYPES, getCategory } from './categories';

// Menu column for a category (Rings is every ring, engagement and wedding together): a short list of its types, each opening that type's page
// (/shop/necklaces/riviera). The full list is in the tabs on the category page. A label that is
// not a type (or not yet) opens the category page; `alias` points a menu label at a type with another name.
const shopColumn = (title, slug, labels, alias = {}) => ({
  title,
  to: `/shop/${slug}`, // the column heading opens the whole category
  links: labels.map((label) => {
    const t = CATEGORY_TYPES[slug].find((x) => x.name === (alias[label] || label));
    return { label, to: t ? `/shop/${slug}/${t.slug}` : `/shop/${slug}` };
  }),
});

// A column link is either a label (goes to the menu item's page) or { label, to }
export const MAIN_NAV = [
  {
    label: 'Engagement',
    // "Shop all" (and the menu title) opens every ring, with the ring type tabs
    to: '/shop/rings',
    cta: 'Shop All Engagement',
    columns: [
      {
        ...shopColumn('Engagement Rings', 'rings', ['Hidden Halo', '3 Stones', 'Solitaire', 'Special', 'Split Shank', 'Solitaire Diamond Shank', '5 Stones', '3 Stones Halo', 'Half Eternity']),
        split: 2, // one heading over two columns of links
      },
    ],
  },
  {
    label: 'Jewelry',
    to: '/shop',
    cta: 'Shop All Jewelry',
    image: getCategory('necklaces')?.image,
    columns: [
      shopColumn('Rings', 'rings', ['Solitaire', '3/4 Band', '5 Stones', 'Eternity Band', '7 Stones', 'Half Eternity', 'Special']),
      shopColumn('Earrings', 'earrings', ['Hanging', 'Hoops', 'Studs', 'Huggies', 'Martini', 'C Hoops', 'Special', 'Crawler', 'Omega Hoops']),
      shopColumn('Necklaces', 'necklaces', ['Riviera', 'Tennis', 'Station', 'Special', 'Station Line', 'Solitaire', 'Pendant', 'Double Strand Station'], {
        'Station Line': 'Station Line Tennis',
      }),
      shopColumn('Bracelets', 'bracelets', ['Tennis', 'Bangles', 'Station Line Tennis', 'Station', 'Special']),
    ],
  },
  {
    label: 'Diamonds',
    to: '/shop/engagement-rings',
    // Simple dropdown. TODO: point Natural / Lab Grown to their own pages once they exist
    links: [
      { label: 'Shop All Diamonds', to: '/shop' },
      { label: 'Natural Diamonds', to: '/natural-diamonds' },
      { label: 'Lab Grown Diamonds', to: '/lab-grown-diamonds' },
      { label: 'Education', to: '/education' },
    ],
  },
  {
    // External site: `href` instead of `to`
    label: 'Watches',
    href: 'https://ultimatewatch.co/',
  },
  {
    // Sister brand: every link opens ateila.com in a new tab
    label: 'Ateila',
    href: SITE.sisterBrand.url,
    // Same large menu as the shop categories, with its own words and photo
    eyebrow: 'Our sister brand',
    description: 'Lab-grown diamonds in tarnish-resistant sterling silver and solid 10k gold. Studs from $225, tennis bracelets from $1,000.',
    cta: 'Visit ateila.com',
    image: '/img/site/ateila-necklaces.webp',
    cardEyebrow: 'Lab-grown',
    cardTitle: 'Discover Ateila',
    columns: [
      {
        title: 'Shop',
        links: [
          { label: 'Diamond Studs', href: 'https://ateila.com/collections/lab-grown-diamond-studs/' },
          { label: 'Tennis Bracelets', href: 'https://ateila.com/collections/lab-grown-diamond-tennis-bracelets/' },
          { label: 'Hoops and Huggies', href: 'https://ateila.com/collections/hoops-and-huggies/' },
          { label: 'Pendants', href: 'https://ateila.com/collections/pendants/' },
        ],
      },
    ],
  },
  { label: 'Journal', to: '/journal' },
  // Wedding bands, earrings, necklaces and bracelets live under Jewelry; the footer still links each one
  {
    label: 'About',
    to: '/about',
    // Simple dropdown (no mega menu)
    links: [
      { label: 'Our Story', to: '/about' },
      { label: 'Testimonials', to: '/testimonials' },
      { label: 'Education', to: '/education' },
      { label: 'Price Beat Program', to: '/price-beat-program' },
    ],
  },
  {
    label: 'Contact',
    to: '/contact',
    links: [
      { label: 'Book an Appointment', to: '/book-an-appointment' },
      { label: 'Ask a Question', to: '/contact' },
    ],
  },
];

export const FOOTER_NAV = [
  {
    title: 'Shop',
    links: [
      { label: 'Engagement Rings', to: '/shop/engagement-rings' },
      { label: 'Wedding Bands', to: '/shop/wedding-bands' },
      { label: 'Earrings', to: '/shop/earrings' },
      { label: 'Necklaces', to: '/shop/necklaces' },
      { label: 'Bracelets', to: '/shop/bracelets' },
    ],
  },
  {
    title: 'Terms & Conditions',
    links: [
      { label: 'Shipping & Pickup', to: '/policies/shipping-pickup' },
      { label: 'Returns & Exchanges', to: '/policies/returns-exchanges' },
      { label: 'Warranty, Care & Sizing', to: '/policies/warranty-care-sizing' },
      { label: 'Diamond Standards', to: '/policies/diamond-standards' },
      { label: 'Terms and Conditions', to: '/policies/terms-and-conditions' },
      { label: 'Privacy Policy', to: '/policies/privacy-policy' },
    ],
  },
  // Store hours: plain text rows (no link), filled from SITE.hours
  {
    title: 'Store Hours',
    links: SITE.hours.map((h) => ({ label: `${h.days}: ${h.time}` })),
  },
];
