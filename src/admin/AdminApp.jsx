import { useCallback, useEffect, useState } from 'react';
import { LayoutDashboard, Package, ShoppingBag, LogOut, Store, Cloud, HardDrive } from 'lucide-react';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import AdminLogin from './AdminLogin';
import SetNewPassword from './SetNewPassword';
import InstallAppButton from '../components/InstallAppButton';
import Dashboard from './Dashboard';
import ProductsAdmin from './ProductsAdmin';
import OrdersAdmin from './OrdersAdmin';
import { getDb } from '../lib/db';
import { useProducts } from '../context/ProductsContext';
import useRoute from '../hooks/useRoute';
import './admin.css';

const TABS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'orders', label: 'Orders', icon: ShoppingBag },
];

export default function AdminApp() {
  const [db, setDb] = useState(null);
  const [session, setSession] = useState(undefined); // undefined = checking
  const [recovering, setRecovering] = useState(false);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState(null);
  const { allProducts: shownProducts, isFallback } = useProducts();
  // in the dashboard, only count products that really exist in the database
  const allProducts = isFallback ? [] : shownProducts;
  const { path, navigate } = useRoute();
  const tab = TABS.find((t) => path === `/admin/${t.key}`)?.key || 'dashboard';
  const go = (key) => navigate(key === 'dashboard' ? '/admin' : `/admin/${key}`);

  useEffect(() => {
    document.title = "Owner dashboard · Rica's Collections";
    let off = () => {};
    getDb().then(async (d) => {
      setDb(d);
      if (d.isRecovery?.()) setRecovering(true);
      if (d.onRecovery) off = d.onRecovery(setRecovering);
      setSession(await d.getSession());
    });
    return () => off();
  }, []);

  const loadOrders = useCallback(async () => {
    if (!db || !session) return;
    try {
      setOrders(await db.listOrders());
    } catch (err) {
      notify(err.message, true);
    }
  }, [db, session]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadOrders();
    if (!db) return;
    const unsub = db.subscribe(loadOrders);
    const t = setInterval(loadOrders, 30000); // pick up new orders from customers
    return () => {
      unsub();
      clearInterval(t);
    };
  }, [db, loadOrders]);

  const notify = (message, isError = false) => {
    setToast({ message, isError, key: Date.now() });
    setTimeout(() => setToast((t) => (t && Date.now() - t.key > 2500 ? null : t)), 2600);
  };

  if (!db || session === undefined) return <div className="admin-loading">Loading…</div>;
  if (recovering)
    return (
      <SetNewPassword
        db={db}
        onDone={(sess) => {
          setRecovering(false);
          setSession(sess);
        }}
      />
    );
  if (!session) return <AdminLogin db={db} onSignedIn={setSession} />;

  const pending = orders.filter((o) => o.status === 'pending').length;

  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-side__brand">
          <Logo onClick={(e) => e.preventDefault()} />
          <span className="adm-side__role">Owner</span>
        </div>
        <nav className="adm-nav">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} className={`adm-nav__btn ${tab === key ? 'is-on' : ''}`} onClick={() => go(key)}>
              <Icon size={19} />
              <span>{label}</span>
              {key === 'orders' && pending > 0 && <em>{pending}</em>}
            </button>
          ))}
        </nav>
        <div className="adm-side__foot">
          <InstallAppButton className="adm-side__install" title="Install admin app" subtitle="Open it like an app" />
          <span className={`adm-mode adm-mode--${db.mode}`} title={db.mode === 'local' ? 'Saved on this device only' : 'Saved online for all customers'}>
            {db.mode === 'local' ? <HardDrive size={14} /> : <Cloud size={14} />}
            {db.mode === 'local' ? 'This device only' : 'Online'}
          </span>
          <div className="adm-side__row">
            <a className="adm-icon" href="/" target="_blank" rel="noreferrer" title="View shop" aria-label="View shop">
              <Store size={18} />
            </a>
            <ThemeToggle />
            <button
              className="adm-icon"
              title="Sign out"
              aria-label="Sign out"
              onClick={async () => {
                await db.signOut();
                setSession(null);
              }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="adm-main" key={tab}>
        {db.mode === 'local' && (
          <div className="adm-banner">
            <HardDrive size={16} />
            <p>
              <strong>Demo mode:</strong> changes and orders are saved in this browser only. Connect the free online
              database (see <code>ADMIN.md</code>) so customers see your products and every order is tracked.
            </p>
          </div>
        )}
        {tab === 'dashboard' && <Dashboard orders={orders} allProducts={allProducts} go={go} />}
        {tab === 'products' && <ProductsAdmin db={db} allProducts={allProducts} orders={orders} notify={notify} />}
        {tab === 'orders' && <OrdersAdmin db={db} orders={orders} notify={notify} />}
      </main>

      {toast && (
        <div className="toast-wrap">
          <div className={`toast ${toast.isError ? 'toast--error' : ''}`} key={toast.key}>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
