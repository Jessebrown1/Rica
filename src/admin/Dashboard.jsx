import { useMemo, useState } from 'react';
import { Trophy, ShoppingBag, Package, Wallet, Clock, ArrowRight } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { RANGES, inRange, bestSellers, summary, perDay, fmtDate } from './stats';
import { nextDeliveryLabel } from '../utils/delivery';

export default function Dashboard({ orders, allProducts, go }) {
  const [range, setRange] = useState('30');
  const days = RANGES.find((r) => r.key === range).days;
  const scoped = useMemo(() => inRange(orders, days), [orders, days]);
  const s = summary(scoped);
  const top = bestSellers(scoped, allProducts);
  const best = top[0];
  const maxQty = top[0]?.qty || 1;
  const chart = perDay(orders, 14);
  const maxDay = Math.max(1, ...chart.map((d) => d.count));
  const live = allProducts.filter((p) => !p.hidden);

  return (
    <div className="adm-page">
      <div className="adm-page__head">
        <div>
          <h1>Dashboard</h1>
          <p className="adm-muted">Next delivery day: {nextDeliveryLabel()}</p>
        </div>
        <div className="adm-seg" role="tablist">
          {RANGES.map((r) => (
            <button key={r.key} className={range === r.key ? 'is-on' : ''} onClick={() => setRange(r.key)}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="adm-kpis">
        <Kpi icon={ShoppingBag} label="Orders" value={s.orders} hint={`${s.pending} pending`} onClick={() => go('orders')} />
        <Kpi icon={Package} label="Items ordered" value={s.items} hint="excl. cancelled" />
        <Kpi icon={Wallet} label="Confirmed sales" value={formatPrice(s.revenue)} hint={`${formatPrice(s.requested)} requested`} />
        <Kpi icon={Clock} label="Products live" value={live.length} hint={`${allProducts.filter((p) => p.soldOut).length} sold out`} onClick={() => go('products')} />
      </div>

      <div className="adm-grid">
        <section className="adm-card adm-best">
          <div className="adm-card__head">
            <h2>
              <Trophy size={18} /> Most bought
            </h2>
          </div>
          {best ? (
            <>
              <div className="adm-best__hero">
                {best.image && <img src={best.image} alt="" />}
                <div>
                  <span className="adm-chip">#1 best seller</span>
                  <p className="adm-best__name">{best.name}</p>
                  <p className="adm-muted">
                    {best.qty} bought · {formatPrice(best.revenue)} · {best.orders} order{best.orders > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <ol className="adm-rank">
                {top.slice(0, 8).map((r, i) => (
                  <li key={r.id}>
                    <span className="adm-rank__n">{i + 1}</span>
                    {r.image ? <img src={r.image} alt="" /> : <span className="adm-rank__ph" />}
                    <div className="adm-rank__body">
                      <p>
                        {r.name} {!r.exists && <em className="adm-muted">(removed)</em>}
                      </p>
                      <div className="adm-bar">
                        <i style={{ width: `${(r.qty / maxQty) * 100}%`, animationDelay: `${i * 60}ms` }} />
                      </div>
                    </div>
                    <span className="adm-rank__qty">{r.qty}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <Empty text="No orders yet in this period. Orders appear here when customers tap “Checkout via WhatsApp”." />
          )}
        </section>

        <div className="adm-col">
          <section className="adm-card">
            <div className="adm-card__head">
              <h2>Orders · last 14 days</h2>
            </div>
            <div className="adm-chart" aria-label="Orders per day">
              {chart.map((d, i) => (
                <div key={i} className={`adm-chart__col ${d.isSat ? 'is-sat' : ''}`} title={`${d.date.toDateString()}: ${d.count}`}>
                  <span className="adm-chart__val">{d.count || ''}</span>
                  <span className="adm-chart__track">
                    <i style={{ height: `${(d.count / maxDay) * 100}%`, animationDelay: `${i * 30}ms` }} />
                  </span>
                  <span className="adm-chart__lbl">{d.label}</span>
                </div>
              ))}
            </div>
            <p className="adm-muted adm-small">Pink columns are Saturdays (delivery days).</p>
          </section>

          <section className="adm-card">
            <div className="adm-card__head">
              <h2>Recent orders</h2>
              <button className="adm-link" onClick={() => go('orders')}>
                All orders <ArrowRight size={14} />
              </button>
            </div>
            {orders.length ? (
              <ul className="adm-recent">
                {orders.slice(0, 5).map((o) => (
                  <li key={o.id}>
                    <div>
                      <p>{o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
                      <span className="adm-muted adm-small">{fmtDate(o.createdAt)}</span>
                    </div>
                    <div className="adm-recent__end">
                      <strong>{formatPrice(o.total)}</strong>
                      <span className={`adm-status adm-status--${o.status}`}>{o.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty text="No orders yet." />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value, hint, onClick }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag className="adm-kpi" onClick={onClick}>
      <span className="adm-kpi__icon">
        <Icon size={18} />
      </span>
      <span className="adm-kpi__label">{label}</span>
      <strong className="adm-kpi__value">{value}</strong>
      {hint && <span className="adm-kpi__hint">{hint}</span>}
    </Tag>
  );
}

export function Empty({ text }) {
  return <p className="adm-empty">{text}</p>;
}
