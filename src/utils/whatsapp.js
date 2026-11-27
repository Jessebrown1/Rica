import { BRAND, DELIVERY } from '../data/site';
import { formatPrice } from './format';
import { getDb } from '../lib/db';

export const whatsappLink = (text = '') =>
  `https://wa.me/${BRAND.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Builds the order message from cart lines: [{ product, qty }] */
export const buildOrderMessage = (lines) => {
  const subtotal = lines.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const items = lines
    .map(
      ({ product, qty }) =>
        `• ${product.name} — Qty: ${qty} — ${formatPrice(product.price)} each (${formatPrice(
          product.price * qty
        )})`
    )
    .join('\n');

  return [
    `Hello ${BRAND.name}! I would like to order the following items:`,
    '',
    items,
    '',
    `Total: ${formatPrice(subtotal)}`,
    '',
    `I understand deliveries are made only on ${DELIVERY.day}s.`,
    'Please let me know how to proceed with my order.',
  ].join('\n');
};

/** Saves the order for the owner's admin panel (fire-and-forget), then opens WhatsApp. */
export const orderOnWhatsApp = (lines) => {
  const items = lines.map(({ product, qty }) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    qty,
  }));
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  getDb()
    .then((db) => db.recordOrder({ items, total }))
    .catch((err) => console.error('Could not record order', err));
  // window.open must run synchronously inside the click so phones don't block it
  window.open(whatsappLink(buildOrderMessage(lines)), '_blank', 'noopener,noreferrer');
};

export const askAboutProduct = (product) =>
  whatsappLink(
    `Hello ${BRAND.name}! I'm interested in the ${product.name} (${formatPrice(
      product.price
    )}). Is it available?`
  );
