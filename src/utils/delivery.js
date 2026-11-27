import { DELIVERY } from '../data/site';

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** The next delivery date (today if today is delivery day). */
export const nextDeliveryDate = (from = new Date()) => {
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  const diff = (DELIVERY.dayIndex - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff);
  return d;
};

/** e.g. "Today", "Tomorrow" or "Sat 29 Nov" */
export const nextDeliveryLabel = (from = new Date()) => {
  const next = nextDeliveryDate(from);
  const today = new Date(from);
  const tomorrow = new Date(from);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (sameDay(next, today)) return 'Today';
  if (sameDay(next, tomorrow)) return 'Tomorrow';
  return next.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
};
