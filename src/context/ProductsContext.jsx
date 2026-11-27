import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { products as seed, categoriesFor } from '../data/products';
import { getDb } from '../lib/db';

const ProductsContext = createContext(null);

/** Live product list (from the admin panel's database), with the starter catalogue as fallback. */
export function ProductsProvider({ children }) {
  const [all, setAll] = useState(seed);
  const [loading, setLoading] = useState(true);
  // true when the online database is empty and the shop is showing the starter catalogue instead
  const [isFallback, setIsFallback] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const db = await getDb();
      const list = await db.listProducts();
      const useSeed = !list.length && db.mode !== 'local';
      setAll(useSeed ? seed : list);
      setIsFallback(useSeed);
    } catch (err) {
      console.error('Could not load products', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    let unsub = () => {};
    getDb().then((db) => (unsub = db.subscribe(refresh)));
    return () => unsub();
  }, [refresh]);

  const value = useMemo(() => {
    const products = all.filter((p) => !p.hidden);
    return {
      products,
      allProducts: all,
      categories: categoriesFor(products),
      getProduct: (id) => all.find((p) => String(p.id) === String(id)),
      loading,
      isFallback,
      refresh,
    };
  }, [all, loading, isFallback, refresh]);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export const useProducts = () => useContext(ProductsContext);
