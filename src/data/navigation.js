export const MAIN_NAV = [
  {
    label: 'Engagement Rings',
    to: '/shop/engagement-rings',
    columns: [
      { title: 'By Style', links: ['Solitaire', 'Halo', 'Three Stone', 'Hidden Halo', 'Vintage'] },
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
  { label: 'About', to: '/about' },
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
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'Shipping & Returns', to: '/contact' },
      { label: 'Ring Size Guide', to: '/contact' },
      { label: 'Lifetime Warranty', to: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Craftsmanship', to: '/about' },
      { label: 'Conflict-Free Promise', to: '/about' },
      { label: 'Careers', to: '/about' },
    ],
  },
];
