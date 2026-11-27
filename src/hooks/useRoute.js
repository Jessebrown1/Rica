import { useEffect, useState } from 'react';

const EVENT = 'ricas:navigate';

/** Old "#/admin" links → "/admin" (keeps bookmarks working). */
const upgradeHashLink = () => {
  const h = window.location.hash;
  if (h.startsWith('#/admin')) {
    window.history.replaceState(null, '', h.slice(1));
  }
};

/** Tiny path router: "/admin", "/admin/products", … everything else is the shop. */
export default function useRoute() {
  const read = () => {
    upgradeHashLink();
    return window.location.pathname.replace(/\/+$/, '') || '/';
  };
  const [path, setPath] = useState(read);

  useEffect(() => {
    const on = () => setPath(read());
    window.addEventListener('popstate', on);
    window.addEventListener(EVENT, on);
    return () => {
      window.removeEventListener('popstate', on);
      window.removeEventListener(EVENT, on);
    };
  }, []);

  const navigate = (to) => {
    if (to === window.location.pathname) return;
    window.history.pushState(null, '', to);
    window.dispatchEvent(new Event(EVENT));
    window.scrollTo({ top: 0 });
  };

  return { path, navigate };
}
