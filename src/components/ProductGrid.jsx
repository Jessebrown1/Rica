import ProductCard from './ProductCard';

export default function ProductGrid({ items, onView }) {
  return (
    <div className="pgrid">
      {items.map((p, i) => (
        <ProductCard
          key={p.id}
          product={p}
          index={i}
          onView={onView}
        />
      ))}
    </div>
  );
}
