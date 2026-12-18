import { SITE } from '../constants/site';

import { RING_STYLES, getCategory } from './categories';

// Column whose links all go to one category page
const shopColumn = (title, slug, labels) => ({
  title,
  links: labels.map((label) => ({ label, to: `/shop/${slug}` })),
});

// A column link is either a label (goes to the menu item's page) or { label, to }
export const MAIN_NAV = [
  {
    label: 'Engagement',
    to: '/shop/engagement-rings',
    columns: [
      { title: 'By Style', links: RING_STYLES.map((st) => ({ label: st.name, to: `/ring-styles/${st.slug}` })) },
      { title: 'By Metal', links: ['Platinum', 'White Gold', 'Yellow Gold', 'Rose Gold'] },
    ],
  },
  {
    label: 'Jewelry',
    to: '/shop',
    image: getCategory('necklaces')?.image,
    columns: [
      shopColumn('Rings', 'wedding-bands', ['Solitaire', '3/4 Band', '5 Stones', 'Eternity Band', '7 Stones', 'Half Eternity', 'Special']),
      shopColumn('Earrings', 'earrings', ['Hanging', 'Hoops', 'Studs', 'Huggies', 'Martini', 'C Hoops', 'Special', 'Crawler', 'Omega Hoops']),
      shopColumn('Necklaces', 'necklaces', ['Riviera', 'Tennis', 'Station', 'Special', 'Station Line', 'Solitaire', 'Pendant', 'Double Strand Station']),
      shopColumn('Bracelets', 'bracelets', ['Tennis', 'Bangles', 'Station Line Tennis', 'Station', 'Special']),
    ],
  },
  {
    label: 'Diamonds',
    to: '/shop/engagement-rings',
    // Simple dropdown. TODO: point Natural / Lab Grown to their own pages once they exist
    links: [
      { label: 'Shop All Diamonds', to: '/shop/engagement-rings' },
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
    // Sister brand (external site)
    label: SITE.sisterBrand.name,
    href: SITE.sisterBrand.url,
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
      { label: 'Shipping & Pickup', to: '/contact' },
      { label: 'Returns & Exchanges', to: '/contact' },
      { label: 'Warranty, Care & Sizing', to: '/contact' },
      { label: 'Diamond Standards', to: '/about' },
      { label: 'Terms and Conditions', to: '/contact' },
      { label: 'Privacy Policy', to: '/contact' },
    ],
  },
  // Store hours: plain text rows (no link), filled from SITE.hours
  {
    title: 'Store Hours',
    links: SITE.hours.map((h) => ({ label: `${h.days}: ${h.time}` })),
  },
];
