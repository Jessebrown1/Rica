import { localDb } from './localDb';

/**
 * Picks the database:
 *  - Supabase (online, shared by every customer) when .env has the keys
 *  - otherwise local (this browser only)
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

let dbPromise;
export const getDb = () => {
  if (!dbPromise) {
    dbPromise =
      url && key
        ? import('./supabaseDb')
            .then((m) => m.createSupabaseDb(url, key))
            .catch((err) => {
              console.error('Online database unavailable, using local data.', err);
              return localDb;
            })
        : Promise.resolve(localDb);
  }
  return dbPromise;
};
