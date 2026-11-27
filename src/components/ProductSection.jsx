import { forwardRef } from 'react';
import { SearchX, X } from 'lucide-react';
import ProductGrid from './ProductGrid';
import Reveal from './Reveal';
import { PROMOS } from '../data/site';
import { formatPrice } from '../utils/format';

const SORTS = {
  featured: { label: 'Featured', fn: () => 0 },
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
};

const ProductSection = forwardRef(function ProductSection(
  { items, category, query, saleOnly, sort, onSortChange, onClearFilters, onView },
  ref
) {
  const sorted = [...items].sort(SORTS[sort].fn);
  const hasFilters = category !== 'All Products' || query || saleOnly;

  let heading = category === 'All Products' ? 'Shop All Products' : category;
  if (saleOnly) heading = `Great Value — under ${formatPrice(PROMOS.valueDeals.maxPrice)}`;

  return (
    <section className="catalog" ref={ref} id="shop" aria-labelledby="catalog-title">
      <Reveal className="catalog__head">
        <div>
          <h2 id="catalog-title" className="section-title">
            {heading}
          </h2>
          <p className="catalog__meta" aria-live="polite">
            {items.length} {items.length === 1 ? 'item' : 'items'}
            {query && (
              <>
                {' '}for <strong>&ldquo;{query}&rdquo;</strong>
              </>
            )}
          </p>
        </div>

        <div className="catalog__tools">
          {hasFilters && (
            <button className="chip-btn" onClick={onClearFilters}>
              <X size={14} /> Clear filters
            </button>
          )}
          <label className="sort">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
              {Object.entries(SORTS).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Reveal>

      {sorted.length ? (
        <ProductGrid key={`${category}-${query}-${saleOnly}-${sort}`} items={sorted} onView={onView} />
      ) : (
        <div className="empty">
          <div className="empty__icon">
            <SearchX size={30} />
          </div>
          <h3>No products found</h3>
          <p>
            We couldn&rsquo;t find anything matching your search. Try a different word or browse
            another category.
          </p>
          <button className="dark-btn" onClick={onClearFilters}>
            Show all products
          </button>
        </div>
      )}
    </section>
  );
});

export default ProductSection;
