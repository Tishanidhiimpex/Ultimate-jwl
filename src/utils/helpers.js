import { SITE } from '../constants/site';

// Join conditional class names: cn('a', cond && 'b') -> 'a b'
export const cn = (...classes) => classes.filter(Boolean).join(' ');

// formatPrice(10500) -> "$10,500" | formatPrice(10500, true) -> "$10,500.00"
export const formatPrice = (value, withCents = false) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: SITE.currency,
    minimumFractionDigits: withCents ? 2 : 0,
    maximumFractionDigits: withCents ? 2 : 0,
  }).format(value);

// Free Unsplash jewelry photo, cropped to size. Replace with your own product photography later.
// crop: 'entropy' keeps the busiest part; 'center' when the subject sits in the middle of the photo
export const jewelryImage = (photoId, width = 800, height = width, crop = 'entropy') =>
  `https://images.unsplash.com/photo-${photoId}?w=${width}&h=${height}&fit=crop&crop=${crop}&q=80&auto=format`;
