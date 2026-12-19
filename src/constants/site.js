export const SITE = {
  name: 'Ultimate JWL',
  tagline: 'Fine Diamond Jewelry',
  email: 'concierge@ultimatediamond.com',
  phone: '+1 646 366 8018',
  address: '19 W 47th St, New York, NY 10036, United States',
  // Opens the store on Google Maps (used by the address in the footer and on the contact page)
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Ultimate Diamond, 19 W 47th St, New York, NY 10036'),
  // Store hours, shown in the footer and on the contact page
  hours: [
    { days: 'Mon - Fri', time: '11:00 AM - 6:30 PM' },
    { days: 'Sat', time: '10:00 AM - 6:00 PM' },
    { days: 'Sun', time: '10:00 AM - 5:00 PM' },
  ],
  sisterBrand: {
    name: 'Ateila',
    url: 'https://ateila.com/',
    text: 'Lab-grown diamond jewelry in tarnish-resistant sterling silver and solid 10k gold. Studs from $225, tennis bracelets from $1,000.',
  },
  currency: 'USD',
  freeShippingThreshold: 500,
  shippingFee: 25,
};

// Where our reviews live (review badges on the About and Testimonials pages link here)
export const REVIEW_LINKS = {
  Yelp: 'https://www.yelp.com/biz/ultimate-diamond-new-york-6',
  Google: 'https://www.google.com/search?q=Ultimate+Diamond+Co&kgmid=/g/1tgdv18b8',
  BBB: 'https://www.bbb.org/us/ny/new-york/profile/jewelry-stores/ultimate-diamond-co-0121-168330',
};

export const SOCIAL_LINKS = [{ label: 'Instagram', href: 'https://www.instagram.com/ultimatediamondco' }];
