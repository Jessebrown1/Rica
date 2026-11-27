/**
 * ONLINE database — Supabase (free tier is plenty for a small shop).
 * Turned on automatically when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
 * are set in a .env file. Setup steps: see ADMIN.md and supabase/schema.sql.
 */
import { products as seed } from '../data/products';

const BUCKET = 'product-images';

// DB columns are snake_case; the app uses camelCase.
const toRow = (p) => ({
  ...(p.id != null ? { id: p.id } : {}),
  name: p.name,
  category: p.category,
  price: p.price,
  old_price: p.oldPrice ?? null,
  price_note: p.priceNote || null,
  image: p.image,
  image_position: p.imagePosition || null,
  description: p.description || '',
  keywords: p.keywords || [],
  featured: !!p.featured,
  popular: !!p.popular,
  sold_out: !!p.soldOut,
  hidden: !!p.hidden,
});
const fromRow = (r) => ({
  id: r.id,
  name: r.name,
  category: r.category,
  price: Number(r.price),
  oldPrice: r.old_price != null ? Number(r.old_price) : undefined,
  priceNote: r.price_note || undefined,
  image: r.image,
  imagePosition: r.image_position || undefined,
  description: r.description || '',
  keywords: r.keywords || [],
  featured: r.featured,
  popular: r.popular,
  soldOut: r.sold_out,
  hidden: r.hidden,
  createdAt: r.created_at,
});
const orderFromRow = (r) => ({
  id: r.id,
  createdAt: r.created_at,
  status: r.status,
  items: r.items || [],
  total: Number(r.total),
  note: r.note || '',
});

export async function createSupabaseDb(url, key) {
  const { createClient } = await import('@supabase/supabase-js');
  // A password-reset email link lands here with "type=recovery" in the address.
  let recovery = /type=recovery/.test(window.location.hash + window.location.search);
  const sb = createClient(url, key);
  const listeners = new Set();
  const emit = () => listeners.forEach((fn) => fn());
  const recoveryListeners = new Set();
  sb.auth.onAuthStateChange((event) => {
    if (event === 'PASSWORD_RECOVERY') {
      recovery = true;
      recoveryListeners.forEach((fn) => fn(true));
    }
  });
  const check = ({ data, error }) => {
    if (error) throw new Error(error.message);
    return data;
  };

  return {
    mode: 'online',
    authKind: 'email',

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    async listProducts() {
      const rows = check(await sb.from('products').select('*').order('id', { ascending: true }));
      return rows.map(fromRow);
    },

    async saveProduct(product) {
      const row = toRow(product);
      const query =
        product.id != null
          ? sb.from('products').update(row).eq('id', product.id).select().single()
          : sb.from('products').insert(row).select().single();
      const saved = fromRow(check(await query));
      emit();
      return saved;
    },

    async deleteProduct(id) {
      check(await sb.from('products').delete().eq('id', id));
      emit();
    },

    /** Copies the starter catalogue into an empty online database. */
    async importStarterProducts() {
      check(await sb.from('products').insert(seed.map((p) => toRow({ ...p, id: undefined }))));
      emit();
    },

    async uploadImage(blob) {
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
      check(await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false }));
      return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
    },

    async recordOrder(order) {
      // customers can insert orders but not read them (see schema.sql policies)
      check(await sb.from('orders').insert({ items: order.items, total: order.total, status: 'pending' }));
    },

    async listOrders() {
      const rows = check(await sb.from('orders').select('*').order('created_at', { ascending: false }).limit(2000));
      return rows.map(orderFromRow);
    },

    async updateOrder(id, patch) {
      check(await sb.from('orders').update(patch).eq('id', id));
      emit();
    },

    async deleteOrder(id) {
      check(await sb.from('orders').delete().eq('id', id));
      emit();
    },

    async getSession() {
      const { data } = await sb.auth.getSession();
      return data.session ? { user: data.session.user.email } : null;
    },
    async signIn({ email, password }) {
      check(await sb.auth.signInWithPassword({ email, password }));
      return this.getSession();
    },
    async signOut() {
      await sb.auth.signOut();
    },

    // ── password reset ──
    canResetPassword: true,
    isRecovery: () => recovery,
    onRecovery(fn) {
      recoveryListeners.add(fn);
      return () => recoveryListeners.delete(fn);
    },
    async requestPasswordReset(email) {
      check(
        await sb.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/admin`,
        })
      );
    },
    async updatePassword(password) {
      check(await sb.auth.updateUser({ password }));
      recovery = false;
      recoveryListeners.forEach((fn) => fn(false));
      return this.getSession();
    },
  };
}
