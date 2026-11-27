import { Search, X } from 'lucide-react';

export default function SearchBar({ query, onChange, onSubmit }) {
  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <input
        id="site-search"
        type="search"
        className="search__input"
        placeholder="Search bags, jewellery, home items..."
        value={query}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />
      {query && (
        <button
          type="button"
          className="search__clear"
          aria-label="Clear search"
          onClick={() => onChange('')}
        >
          <X size={16} />
        </button>
      )}
      <button type="submit" className="search__btn">
        <span className="search__btn-label">Search</span>
        <Search size={18} strokeWidth={2.2} />
      </button>
    </form>
  );
}
