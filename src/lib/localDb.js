/**
 * LOCAL database — saves to this browser only (localStorage).
 * Good for trying the admin panel. Customers on other phones will NOT see
 * changes made here — connect Supabase (see ADMIN.md) for that.
 */
import { products as seed } from '../data/products';
import { blobToDataUrl } from './image';

const P_KEY = 'ricas-db-products-v1';
const O_KEY = 'ricas-db-orders-v1';
const PIN = import.meta.env.VITE_ADMIN_PIN || '2468';
const AUTH_KEY = 'ricas-admin-session';

const read = (k, fallback) => {
  try {
    const raw = localStorage.getItem(k);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    throw new Error('Storage is full on this device. Try smaller photos or connect the online database.');
  }
};

const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn());
// keep other tabs in sync (e.g. admin in one tab, shop in another)
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === P_KEY || e.key === O_KEY) emit();
  });
}

export const localDb = {
  mode: 'local',
  authKind: 'pin',

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  async listProducts() {
    return read(P_KEY, null) ?? seed;
  },

  async saveProduct(product) {
    const list = await this.listProducts();
    let saved;
    if (product.id == null) {
      const id = Math.max(0, ...list.map((p) => Number(p.id) || 0)) + 1;
      saved = { ...product, id, createdAt: new Date().toISOString() };
      write(P_KEY, [saved, ...list]);
    } else {
      saved = product;
      write(P_KEY, list.map((p) => (String(p.id) === String(product.id) ? product : p)));
    }
    emit();
    return saved;
  },

  async deleteProduct(id) {
    const list = await this.listProducts();
    write(P_KEY, list.filter((p) => String(p.id) !== String(id)));
    emit();
  },

  async resetProducts() {
    localStorage.removeItem(P_KEY);
    emit();
  },

  async uploadImage(blob) {
    return blobToDataUrl(blob);
  },

  async recordOrder(order) {
    const orders = read(O_KEY, []);
    const saved = {
      id: `ord_${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
      ...order,
    };
    write(O_KEY, [saved, ...orders].slice(0, 2000));
    emit();
    return saved;
  },

  async listOrders() {
    return read(O_KEY, []);
  },

  async updateOrder(id, patch) {
    write(O_KEY, read(O_KEY, []).map((o) => (o.id === id ? { ...o, ...patch } : o)));
    emit();
  },

  async deleteOrder(id) {
    write(O_KEY, read(O_KEY, []).filter((o) => o.id !== id));
    emit();
  },

  // ── auth (simple PIN — only protects this device) ──
  async getSession() {
    try {
      return sessionStorage.getItem(AUTH_KEY) === '1' ? { user: 'owner' } : null;
    } catch {
      return null;
    }
  },
  async signIn({ pin }) {
    if (String(pin).trim() !== String(PIN)) throw new Error('Wrong PIN. Please try again.');
    sessionStorage.setItem(AUTH_KEY, '1');
    return { user: 'owner' };
  },
  async signOut() {
    sessionStorage.removeItem(AUTH_KEY);
  },
};
