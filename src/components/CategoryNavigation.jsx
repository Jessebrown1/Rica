import { useProducts } from '../context/ProductsContext';

export default function CategoryNavigation({ active, onSelect }) {
  const { categories: CATEGORIES } = useProducts();
  return (
    <div className="categories">
      <span className="categories__label">Categories</span>
      <div className="categories__track" role="tablist" aria-label="Product categories">
        {CATEGORIES.map((cat, i) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            className={`cat-pill ${active === cat ? 'is-active' : ''}`}
            style={{ '--i': i }}
            onClick={() => onSelect(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
