export const STATUSES = [
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Cancelled' },
];

export const RANGES = [
  { key: '7', label: '7 days', days: 7 },
  { key: '30', label: '30 days', days: 30 },
  { key: 'all', label: 'All time', days: null },
];

export const inRange = (orders, days) => {
  if (!days) return orders;
  const from = Date.now() - days * 86400000;
  return orders.filter((o) => new Date(o.createdAt).getTime() >= from);
};

/** Products ranked by quantity bought (cancelled orders excluded). */
export const bestSellers = (orders, allProducts) => {
  const map = new Map();
  orders
    .filter((o) => o.status !== 'cancelled')
    .forEach((o) =>
      (o.items || []).forEach((it) => {
        const key = String(it.id);
        const row = map.get(key) || { id: it.id, name: it.name, qty: 0, revenue: 0, orders: 0 };
        row.qty += Number(it.qty) || 0;
        row.revenue += (Number(it.price) || 0) * (Number(it.qty) || 0);
        row.orders += 1;
        map.set(key, row);
      })
    );
  return [...map.values()]
    .map((r) => {
      const p = allProducts.find((x) => String(x.id) === String(r.id));
      return { ...r, name: p?.name || r.name, image: p?.image, category: p?.category, exists: !!p };
    })
    .sort((a, b) => b.qty - a.qty || b.revenue - a.revenue);
};

export const summary = (orders) => {
  const live = orders.filter((o) => o.status !== 'cancelled');
  const paid = orders.filter((o) => o.status === 'confirmed' || o.status === 'delivered');
  return {
    orders: live.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    items: live.reduce((n, o) => n + (o.items || []).reduce((m, i) => m + (Number(i.qty) || 0), 0), 0),
    revenue: paid.reduce((s, o) => s + (Number(o.total) || 0), 0),
    requested: live.reduce((s, o) => s + (Number(o.total) || 0), 0),
  };
};

/** Orders per day for the last N days → [{ date, label, count }] */
export const perDay = (orders, days = 14) => {
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    out.push({ date: d, label: d.toLocaleDateString('en-GB', { weekday: 'narrow' }), count: 0, isSat: d.getDay() === 6 });
  }
  orders
    .filter((o) => o.status !== 'cancelled')
    .forEach((o) => {
      const t = new Date(o.createdAt);
      t.setHours(0, 0, 0, 0);
      const slot = out.find((x) => x.date.getTime() === t.getTime());
      if (slot) slot.count += 1;
    });
  return out;
};

export const fmtDate = (iso) =>
  new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
