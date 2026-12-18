import { SITE } from '../constants/site';

import { RING_STYLES } from './categories';

// A column link is either a label (goes to the menu item's page) or { label, to }
export const MAIN_NAV = [
  {
    label: 'Engagement Rings',
    to: '/shop/engagement-rings',
    columns: [
      { title: 'By Style', links: RING_STYLES.map((st) => ({ label: st.name, to: `/ring-styles/${st.slug}` })) },
      { title: 'By Metal', links: ['Platinum', 'White Gold', 'Yellow Gold', 'Rose Gold'] },
    ],
  },
  {
    label: 'Wedding Bands',
    to: '/shop/wedding-bands',
    columns: [
      { title: 'Women', links: ['Eternity', 'Half Eternity', 'Classic', 'Stackable'] },
      { title: 'Men', links: ['Classic', 'Diamond', 'Matte Finish', 'Two Tone'] },
    ],
  },
  {
    label: 'Earrings',
    to: '/shop/earrings',
    columns: [{ title: 'Shop', links: ['Studs', 'Hoops', 'Drops', 'Climbers'] }],
  },
  {
    label: 'Necklaces',
    to: '/shop/necklaces',
    columns: [{ title: 'Shop', links: ['Pendants', 'Tennis', 'Chains', 'Lockets'] }],
  },
  {
    label: 'Bracelets',
    to: '/shop/bracelets',
    columns: [{ title: 'Shop', links: ['Tennis', 'Bangles', 'Cuffs', 'Chain'] }],
  },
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
  { label: 'Contact', to: '/contact' },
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
