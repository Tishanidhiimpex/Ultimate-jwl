import { PRODUCT_PHOTOS } from './photos';
import { jewelryImage } from '../utils/helpers';

// Journal articles, newest first. The first one that matches the chosen filter is shown big.
// tint: colour of the gradient behind the title on the card.
// To add an article, add an entry here; its page is /journal/<slug>.
export const JOURNAL_CATEGORIES = ['All', 'Diamonds', 'Engagement', 'Guides', 'Market', 'Watches'];

export const JOURNAL_ARTICLES = [
  {
    slug: 'why-we-made-our-designs-in-sterling-silver',
    title: 'Why We Made Our Designs In Sterling Silver',
    excerpt: 'Same rings, same stones, same bench. A second metal, and a second door into the house.',
    category: 'Guides',
    minutes: 1,
    image: PRODUCT_PHOTOS[1][0],
    tint: '#000000',
  },
  {
    slug: 'rhodium-why-a-white-gold-ring-and-a-silver-one-look-the-same',
    title: 'Rhodium: Why A White Gold Ring And A Silver One Look The Same',
    excerpt: 'The bright white finish on both comes from the same thin plating. Here is what it does, and why it wears.',
    category: 'Guides',
    minutes: 1,
    image: PRODUCT_PHOTOS[5][0],
    tint: '#1c1c1c',
  },
  {
    slug: 'lab-grown-diamonds-in-silver-who-it-is-for',
    title: 'Lab-Grown Diamonds In Silver: Who It Is For',
    excerpt: 'Real diamonds at an everyday price, set in a metal you can wear every day.',
    category: 'Diamonds',
    minutes: 1,
    image: PRODUCT_PHOTOS[7][0],
    tint: '#000000',
  },
  {
    slug: 'how-lab-grown-changed-the-oldest-jeweler-on-47th-street',
    title: 'How Lab-Grown Changed The Oldest Jeweler On 47th Street',
    excerpt: 'Sixty years of natural diamonds, then a new question at the counter. What changed, and what did not.',
    category: 'Market',
    minutes: 1,
    image: PRODUCT_PHOTOS[26][0],
    tint: '#5e1414',
  },
  {
    slug: 'the-real-price-of-getting-daytona-at-retail',
    title: 'The Real Price of Getting Daytona at "Retail"',
    excerpt: 'The sticker price is only part of it. What buyers actually spend to get one from an authorized dealer.',
    category: 'Watches',
    minutes: 4,
    image: jewelryImage('1523170335258-f5ed11844a49', 1200, 900),
    tint: '#2a2a2a',
  },
];

export const getArticle = (slug) => JOURNAL_ARTICLES.find((a) => a.slug === slug);
