import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { STATUSES, fmtDate } from './stats';
import { formatPrice } from '../utils/format';
import { Empty } from './Dashboard';

export default function OrdersAdmin({ db, orders, notify }) {
  const [filter, setFilter] = useState('all');
  const list = filter === 'all' ? orders : orders.filter((o) => o.status === filter);
  const count = (k) => orders.filter((o) => o.status === k).length;

  const update = async (o, patch, msg) => {
    try {
      await db.updateOrder(o.id, patch);
      if (msg) notify(msg);
    } catch (err) {
      notify(err.message, true);
    }
  };

  return (
    <div className="adm-page">
      <div className="adm-page__head">
        <div>
          <h1>Orders</h1>
          <p className="adm-muted">
            Every “Checkout via WhatsApp” is saved here as <b>pending</b>. Update the status after you confirm on WhatsApp.
          </p>
        </div>
      </div>

      <div className="adm-seg adm-seg--wrap">
        <button className={filter === 'all' ? 'is-on' : ''} onClick={() => setFilter('all')}>
          All <span>{orders.length}</span>
        </button>
        {STATUSES.map((s) => (
          <button key={s.key} className={filter === s.key ? 'is-on' : ''} onClick={() => setFilter(s.key)}>
            {s.label} <span>{count(s.key)}</span>
          </button>
        ))}
      </div>

      {list.length ? (
        <ul className="adm-orders">
          {list.map((o, i) => (
            <li key={o.id} className="adm-order" style={{ animationDelay: `${Math.min(i, 15) * 25}ms` }}>
              <div className="adm-order__top">
                <span className="adm-muted adm-small">{fmtDate(o.createdAt)}</span>
                <span className={`adm-status adm-status--${o.status}`}>{o.status}</span>
              </div>
              <ul className="adm-order__items">
                {o.items.map((it, j) => (
                  <li key={j}>
                    <span>
                      {it.qty} × {it.name}
                    </span>
                    <span>{formatPrice(it.price * it.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="adm-order__total">
                <span>Total</span>
                <strong>{formatPrice(o.total)}</strong>
              </div>
              <input
                className="adm-note"
                defaultValue={o.note || ''}
                placeholder="Note (customer name, area…)"
                onBlur={(e) => e.target.value !== (o.note || '') && update(o, { note: e.target.value }, 'Note saved')}
              />
              <div className="adm-order__actions">
                <select
                  className="adm-select"
                  value={o.status}
                  onChange={(e) => update(o, { status: e.target.value }, `Marked ${e.target.value}`)}
                  aria-label="Order status"
                >
                  {STATUSES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <button
                  className="adm-icon adm-icon--danger"
                  aria-label="Delete order"
                  onClick={() => window.confirm('Delete this order record?') && db.deleteOrder(o.id).then(() => notify('Order deleted'))}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty text={filter === 'all' ? 'No orders yet. They appear when customers tap “Checkout via WhatsApp”.' : `No ${filter} orders.`} />
      )}
    </div>
  );
}
