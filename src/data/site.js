/**
 * Brand, contact and promotional content.
 * Edit text and images here — components read from this file.
 */

export const BRAND = {
  name: "Rica's Collections",
  tagline: 'Bringing beauty to you and your home...',
  phoneDisplay: '0544 6984 29',
  phoneHref: 'tel:+233544698429',
  whatsappNumber: '233544698429', // international format, no "+" (used for wa.me links)
  tiktokHandle: "Rica's collections",
  // Placeholder — replace with the real TikTok profile URL, e.g. https://www.tiktok.com/@ricascollections
  tiktokUrl: 'https://www.tiktok.com/search?q=Rica%27s%20collections',
  currency: 'GH₵',
};

/** Delivery schedule — shown in the top bar, cart, product pop-up, shop info and WhatsApp order. */
export const DELIVERY = {
  day: 'Saturday',
  dayIndex: 6, // 0 = Sunday … 6 = Saturday
  message: 'Deliveries are made only on Saturdays.',
};

export const PROMOS = {
  newDeals: {
    title: 'New Deals',
    // Products with `featured: true` in products.js appear in this slider.
  },
  valueDeals: {
    title: 'Great Value Deals',
    lines: ['Find Items On Sale', "Deals you don't want to miss."],
    image: '/images/products/electric-kettle.jpg',
    imageAlt: 'Pink electric kettle',
    // The badge button shows every product priced at or below this amount (GH₵).
    maxPrice: 100,
  },
  featuredCollection: {
    title: 'Discover Our Collections',
    subtitle: 'Home, kitchen & beauty essentials',
    image: '/images/products/silicone-ice-tray.jpg',
    imageAlt: 'Colourful silicone ice cube trays',
    cta: 'Explore Now',
  },
  messages: [
    'Bringing beauty to you and your home...',
    'Discover something beautiful.',
    'Shop home, kitchen and beauty essentials.',
  ],
};
