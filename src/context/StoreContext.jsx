import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useProducts } from './ProductsContext';

const StoreContext = createContext(null);

const CART_KEY = 'ricas-cart-v1';
const WISHLIST_KEY = 'ricas-wishlist-v1';

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode) — app still works in memory */
  }
};

export function StoreProvider({ children }) {
  const { products, loading: productsLoading } = useProducts();
  // cart: { [productId]: qty }
  const [cart, setCart] = useState(() =>
    Object.fromEntries(Object.entries(readStorage(CART_KEY, {})).filter(([, qty]) => qty > 0))
  );
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []).map(String));

  // once products are loaded, forget items that were removed or sold out
  useEffect(() => {
    if (productsLoading) return;
    const ok = new Set(products.filter((p) => !p.soldOut).map((p) => String(p.id)));
    const live = new Set(products.map((p) => String(p.id)));
    setCart((c) => {
      const next = Object.fromEntries(Object.entries(c).filter(([id]) => ok.has(String(id))));
      return Object.keys(next).length === Object.keys(c).length ? c : next;
    });
    setWishlist((w) => {
      const next = w.filter((id) => live.has(String(id)));
      return next.length === w.length ? w : next;
    });
  }, [products, productsLoading]);
  const [drawer, setDrawer] = useState(null); // 'cart' | 'wishlist' | null
  const [toast, setToast] = useState(null);
  const [cartPulse, setCartPulse] = useState(0);
  const toastTimer = useRef();

  useEffect(() => writeStorage(CART_KEY, cart), [cart]);
  useEffect(() => writeStorage(WISHLIST_KEY, wishlist), [wishlist]);

  const showToast = useCallback((message, image) => {
    clearTimeout(toastTimer.current);
    setToast({ message, image, key: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const addToCart = useCallback(
    (product, qty = 1) => {
      if (product.soldOut) {
        showToast(`${product.name} is sold out`, product.image);
        return;
      }
      setCart((c) => ({ ...c, [product.id]: (c[product.id] || 0) + qty }));
      setCartPulse((n) => n + 1);
      showToast(`${product.name} added to cart`, product.image);
    },
    [showToast]
  );

  const setQty = useCallback((id, qty) => {
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const removeFromCart = useCallback((id) => setQty(id, 0), [setQty]);
  const clearCart = useCallback(() => setCart({}), []);

  const toggleWishlist = useCallback(
    (product) => {
      const pid = String(product.id);
      const has = wishlist.includes(pid);
      setWishlist((w) => (has ? w.filter((id) => id !== pid) : [...w.filter((id) => id !== pid), pid]));
      showToast(has ? 'Removed from wishlist' : `${product.name} saved to wishlist`, product.image);
    },
    [wishlist, showToast]
  );

  const cartLines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ product: products.find((p) => String(p.id) === String(id)), qty }))
        .filter((l) => l.product),
    [cart, products]
  );

  const cartCount = cartLines.reduce((n, l) => n + l.qty, 0);
  const subtotal = cartLines.reduce((s, l) => s + l.qty * l.product.price, 0);
  const wishlistProducts = wishlist
    .map((id) => products.find((p) => String(p.id) === id))
    .filter(Boolean);

  const value = {
    cart,
    cartLines,
    cartCount,
    subtotal,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    wishlist,
    wishlistProducts,
    isWished: (id) => wishlist.includes(String(id)),
    toggleWishlist,
    drawer,
    openDrawer: setDrawer,
    closeDrawer: () => setDrawer(null),
    toast,
    cartPulse,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
};
