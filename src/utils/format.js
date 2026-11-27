import { BRAND } from '../data/site';

export const formatPrice = (amount) =>
  `${BRAND.currency}${Number(amount).toLocaleString('en-GH', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

export const discountPercent = (product) =>
  product.oldPrice && product.oldPrice > product.price
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

/** Case-insensitive match against name, category, description and keywords. */
export const matchesQuery = (product, query) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    product.name,
    product.category,
    product.description,
    ...(product.keywords || []),
  ]
    .join(' ')
    .toLowerCase();
  // every word typed must appear somewhere
  return q.split(/\s+/).every((word) => haystack.includes(word));
};
