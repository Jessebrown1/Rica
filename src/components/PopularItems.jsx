import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function PopularItems({ items, onViewAll, onView }) {
  return (
    <section className="popular" aria-labelledby="popular-title">
      <div className="popular__head">
        <h2 id="popular-title" className="section-title">
          Popular Items
        </h2>
        <button className="viewall-btn" onClick={onViewAll}>
          View all <ArrowRight size={18} />
        </button>
      </div>
      {items.length ? (
        <div className="popular__row">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onView={onView} />
          ))}
        </div>
      ) : (
        <p className="popular__empty">No popular items match — try another category.</p>
      )}
    </section>
  );
}
