import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Star, Flame, EyeOff, RotateCcw, Download } from 'lucide-react';
import ProductEditor from './ProductEditor';
import { bestSellers } from './stats';
import { formatPrice } from '../utils/format';
import { Empty } from './Dashboard';

export default function ProductsAdmin({ db, allProducts, orders, notify }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [editing, setEditing] = useState(null); // product | 'new' | null
  const [importing, setImporting] = useState(false);

  const sold = useMemo(() => {
    const m = new Map();
    bestSellers(orders, allProducts).forEach((r) => m.set(String(r.id), r.qty));
    return m;
  }, [orders, allProducts]);

  const cats = [...new Set(allProducts.map((p) => p.category))];
  const list = allProducts.filter(
    (p) =>
      (cat === 'all' || p.category === cat) &&
      (!q || `${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase()))
  );

  const quick = async (p, patch, msg) => {
    try {
      await db.saveProduct({ ...p, ...patch });
      notify(msg);
    } catch (err) {
      notify(err.message, true);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete “${p.name}”? This can't be undone.`)) return;
    try {
      await db.deleteProduct(p.id);
      notify('Product deleted');
    } catch (err) {
      notify(err.message, true);
    }
  };

  return (
    <div className="adm-page">
      <div className="adm-page__head">
        <div>
          <h1>Products</h1>
          <p className="adm-muted">
            {allProducts.length} products · {allProducts.filter((p) => p.soldOut).length} sold out ·{' '}
            {allProducts.filter((p) => p.hidden).length} hidden
          </p>
        </div>
        <button className="dark-btn" onClick={() => setEditing('new')}>
          <Plus size={18} /> Add product
        </button>
      </div>

      <div className="adm-toolbar">
        <label className="adm-search">
          <Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" />
        </label>
        <select className="adm-select" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">All categories</option>
          {cats.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {db.mode === 'local' && (
          <button
            className="ghost-btn"
            onClick={async () => {
              if (window.confirm('Reset to the starter catalogue? Your product edits on this device will be lost.')) {
                await db.resetProducts();
                notify('Catalogue reset');
              }
            }}
          >
            <RotateCcw size={15} /> Reset
          </button>
        )}
      </div>

      {db.mode === 'online' && allProducts.length === 0 && (
        <div className="adm-import">
          <div>
            <p className="adm-import__title">Your online shop has no products yet</p>
            <p className="adm-muted adm-small">
              Customers are seeing the 15 starter products as a placeholder. Import them to start managing them here
              (prices, photos, sold out…), or add your own.
            </p>
          </div>
          <button
            className="dark-btn"
            disabled={importing}
            onClick={async () => {
              setImporting(true);
              try {
                await db.importStarterProducts();
                notify('15 starter products imported');
              } catch (err) {
                notify(err.message, true);
              } finally {
                setImporting(false);
              }
            }}
          >
            <Download size={16} /> {importing ? 'Importing…' : 'Import starter products'}
          </button>
        </div>
      )}

      {list.length ? (
        <ul className="adm-plist">
          {list.map((p, i) => (
            <li key={p.id} className={`adm-prow ${p.hidden ? 'is-hidden' : ''}`} style={{ animationDelay: `${Math.min(i, 15) * 25}ms` }}>
              <img src={p.image} alt="" className="adm-prow__img" />
              <div className="adm-prow__main">
                <p className="adm-prow__name">{p.name}</p>
                <p className="adm-muted adm-small">
                  {p.category} · {formatPrice(p.price)}
                  {p.priceNote ? ` ${p.priceNote}` : ''}
                </p>
                <div className="adm-tags">
                  {p.featured && <span className="adm-tag"><Star size={11} /> New Deals</span>}
                  {p.popular && <span className="adm-tag"><Flame size={11} /> Popular</span>}
                  {p.soldOut && <span className="adm-tag adm-tag--dark">Sold out</span>}
                  {p.hidden && <span className="adm-tag adm-tag--muted"><EyeOff size={11} /> Hidden</span>}
                </div>
              </div>
              <div className="adm-prow__sold">
                <strong>{sold.get(String(p.id)) || 0}</strong>
                <span className="adm-muted adm-small">bought</span>
              </div>
              <div className="adm-prow__actions">
                <button
                  className={`adm-pill ${p.soldOut ? 'is-on' : ''}`}
                  onClick={() => quick(p, { soldOut: !p.soldOut }, p.soldOut ? 'Back in stock' : 'Marked sold out')}
                >
                  {p.soldOut ? 'Restock' : 'Sold out'}
                </button>
                <button className="adm-icon" onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`}>
                  <Pencil size={16} />
                </button>
                <button className="adm-icon adm-icon--danger" onClick={() => remove(p)} aria-label={`Delete ${p.name}`}>
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty text="No products match." />
      )}

      {editing && (
        <ProductEditor
          db={db}
          product={editing === 'new' ? null : editing}
          allProducts={allProducts}
          onClose={() => setEditing(null)}
          onSaved={(p, isNew) => {
            setEditing(null);
            notify(isNew ? `“${p.name}” added to the shop` : 'Changes saved');
          }}
        />
      )}
    </div>
  );
}
