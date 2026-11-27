/**
 * ─────────────────────────────────────────────────────────────
 *  RICA'S COLLECTIONS — PRODUCT CATALOGUE
 * ─────────────────────────────────────────────────────────────
 *  Products and prices come from the Rica's Collections product photos.
 *  Names and descriptions were written from what is visible in each photo —
 *  adjust wording as needed.
 *
 *  How to add / edit a product:
 *    - name / description / price      → plain values (price in GH₵)
 *    - priceNote                       → optional, e.g. 'each' or 'incl. 2 lights'
 *    - oldPrice                        → optional; set it to show a sale badge
 *    - rating                          → optional; leave out if you have no real rating
 *    - image                           → drop a file into /public/images/products and point to it
 *    - imagePosition                   → optional CSS object-position, e.g. 'center bottom'
 *    - featured: true                  → appears in the "New Deals" slider
 *    - popular: true                   → appears first in "Popular Items"
 *    - keywords                        → extra words customers might search for
 *
 *  Categories with no products are hidden automatically, so you can add
 *  earrings, bags or jewellery later and their tab will appear.
 * ─────────────────────────────────────────────────────────────
 */

export const ALL_CATEGORIES = [
  'All Products',
  'Trendy Earrings',
  'Stylish Bags',
  'Jewellery',
  'Home Items',
  'Kitchen Appliances',
  'Kitchen Essentials',
  'Hair & Beauty',
  'Gadgets',
  'Accessories',
  'Other Products',
];

const img = (file) => `/images/products/${file}.jpg`;

/** Starter catalogue. Used until the owner edits products in the admin panel. */
export const products = [
  // ── Kitchen Appliances ───────────────────────────────────
  {
    id: 1,
    name: 'Silver Crest 8L Air Fryer',
    category: 'Kitchen Appliances',
    price: 550,
    image: img('air-fryer-8l'),
    description:
      'Extra-large 8-litre capacity air fryer with 2400W power and a digital touch display. Crispy, healthier meals for the whole family.',
    featured: true,
    popular: true,
    keywords: ['airfryer', 'fryer', 'silvercrest', 'cooking', 'appliance', 'chips'],
  },
  {
    id: 2,
    name: 'Pink Electric Kettle',
    category: 'Kitchen Appliances',
    price: 170,
    image: img('electric-kettle'),
    description: 'A pretty pink cordless electric kettle — boils water fast for tea, coffee and more.',
    featured: true,
    popular: true,
    keywords: ['kettle', 'tea', 'water', 'boiler', 'pink', 'appliance'],
  },
  {
    id: 3,
    name: 'Sokany Sandwich Maker',
    category: 'Kitchen Appliances',
    price: 170,
    image: img('sandwich-maker'),
    description:
      'Sokany SK-08060 sandwich maker, 750W with non-stick double-sided heating plates. Perfect toasted sandwiches in minutes.',
    featured: true,
    popular: true,
    keywords: ['sandwich', 'toaster', 'sokany', 'breakfast', 'appliance', 'grill'],
  },

  // ── Kitchen Essentials ───────────────────────────────────
  {
    id: 4,
    name: 'Rolling Egg Dispenser',
    category: 'Kitchen Essentials',
    price: 40,
    image: img('egg-dispenser'),
    description:
      'Two-tier rolling egg holder for the fridge — keeps eggs organised and rolls the next one forward.',
    keywords: ['egg', 'egg holder', 'fridge', 'organiser', 'storage', 'kitchen'],
  },
  {
    id: 5,
    name: 'Food Storage Container',
    category: 'Kitchen Essentials',
    price: 30,
    priceNote: 'each',
    image: img('food-storage-container'),
    description: 'Sturdy food storage container with a clear lid. Available in assorted colours.',
    keywords: ['container', 'lunch box', 'storage', 'bowl', 'plastic', 'kitchen'],
  },
  {
    id: 6,
    name: 'Silicone Ice Cube Tray with Lid',
    category: 'Kitchen Essentials',
    price: 50,
    priceNote: 'each',
    image: img('silicone-ice-tray'),
    description: 'Flexible silicone ice tray with a cover — easy release cubes. Assorted colours.',
    popular: true,
    keywords: ['ice', 'ice tray', 'silicone', 'freezer', 'mould', 'kitchen'],
  },

  // ── Home Items ───────────────────────────────────────────
  {
    id: 7,
    name: 'Full-Length Standing Mirror',
    category: 'Home Items',
    price: 230,
    image: img('standing-mirror'),
    description: 'Tall full-length mirror with a slim black frame for your bedroom or dressing area.',
    featured: true,
    popular: true,
    keywords: ['mirror', 'full length', 'dressing', 'bedroom', 'decor'],
  },
  {
    id: 8,
    name: 'RAF Electric Steam Iron',
    category: 'Home Items',
    price: 150,
    image: img('steam-iron'),
    imagePosition: 'center 80%',
    description: 'RAF electric steam iron for smooth, wrinkle-free clothes.',
    keywords: ['iron', 'steam iron', 'clothes', 'laundry', 'raf', 'appliance'],
  },
  {
    id: 9,
    name: 'IKEDA Air Freshener Gel',
    category: 'Home Items',
    price: 90,
    priceNote: 'each',
    image: img('ikeda-air-freshener'),
    description: 'IKEDA gel air freshener in assorted fruity scents to keep your home smelling lovely.',
    keywords: ['air freshener', 'fragrance', 'scent', 'ikeda', 'room', 'car'],
  },
  {
    id: 10,
    name: 'Soft Toilet Seat Cover',
    category: 'Home Items',
    price: 30,
    image: img('toilet-seat-cover'),
    description: 'Warm, plush washable toilet seat cover. Available in pink, blue, green and beige.',
    keywords: ['toilet', 'seat cover', 'bathroom', 'washroom'],
  },

  // ── Hair & Beauty ────────────────────────────────────────
  {
    id: 11,
    name: 'RAF Hair Straightener Brush',
    category: 'Hair & Beauty',
    price: 80,
    image: img('hair-straightener-brush'),
    description: 'RAF heated straightening brush — smooth, sleek hair in one easy brush-through.',
    popular: true,
    keywords: ['hair', 'straightener', 'brush', 'heated brush', 'raf', 'beauty'],
  },
  {
    id: 12,
    name: 'RAF Hair Straightener',
    category: 'Hair & Beauty',
    price: 100,
    image: img('hair-straightener'),
    description: 'RAF flat iron hair straightener with ceramic plates for silky, straight styles.',
    keywords: ['hair', 'straightener', 'flat iron', 'raf', 'beauty'],
  },
  {
    id: 13,
    name: 'Hot Styling Comb',
    category: 'Hair & Beauty',
    price: 75,
    priceNote: 'each',
    image: img('hot-styling-comb'),
    description: 'Electric double-sided styling comb for straightening and curling.',
    keywords: ['hair', 'comb', 'hot comb', 'straightener', 'curls', 'beauty'],
  },

  // ── Gadgets ──────────────────────────────────────────────
  {
    id: 14,
    name: 'Q13 Selfie Stick Tripod',
    category: 'Gadgets',
    price: 350,
    priceNote: 'incl. 2 lights',
    image: img('selfie-stick-tripod'),
    description:
      'Q13 extendable selfie stick and tripod with Bluetooth remote — comes with 2 fill lights. Great for content creators.',
    featured: true,
    keywords: ['selfie', 'tripod', 'ring light', 'phone stand', 'tiktok', 'content'],
  },
  {
    id: 15,
    name: 'F11-2 Wireless Microphone',
    category: 'Gadgets',
    price: 70,
    priceNote: 'each',
    image: img('wireless-microphone'),
    description: 'Clip-on wireless lavalier microphone for phones — clear audio for videos and live streams.',
    keywords: ['microphone', 'mic', 'wireless', 'lavalier', 'tiktok', 'content'],
  },
];

/** Only categories that actually have (visible) products, plus "All Products". */
export const categoriesFor = (list) =>
  [
    ...ALL_CATEGORIES,
    // categories the owner typed in the admin panel that aren't in the list above
    ...[...new Set(list.map((p) => p.category))].filter((c) => !ALL_CATEGORIES.includes(c)),
  ].filter((c) => c === 'All Products' || list.some((p) => p.category === c));

export const CATEGORIES = categoriesFor(products);

export const getProductById = (id) => products.find((p) => p.id === id);
