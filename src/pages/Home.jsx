import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from '../components/Header';
import CategoryNavigation from '../components/CategoryNavigation';
import PromotionalSection from '../components/PromotionalSection';
import ProductSection from '../components/ProductSection';
import CartDrawer from '../components/CartDrawer';
import WishlistDrawer from '../components/WishlistDrawer';
import ProductModal from '../components/ProductModal';
import ShopInfoModal from '../components/ShopInfoModal';
import Toast from '../components/Toast';
import Footer from '../components/Footer';
import MobileMenu from '../components/MobileMenu';
import MobileTabBar from '../components/MobileTabBar';
import Reveal from '../components/Reveal';
import DeliveryBar from '../components/DeliveryBar';
import SplashScreen from '../components/SplashScreen';
import { useProducts } from '../context/ProductsContext';
import { matchesQuery } from '../utils/format';
import { PROMOS } from '../data/site';

const ALL = 'All Products';

export default function Home() {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');
  const [saleOnly, setSaleOnly] = useState(false);
  const [sort, setSort] = useState('featured');
  const [viewing, setViewing] = useState(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const catalogRef = useRef(null);
  const { products, categories } = useProducts();

  useEffect(() => {
    if (!categories.includes(category)) setCategory(ALL);
  }, [categories, category]);

  const scrollToCatalog = () =>
    requestAnimationFrame(() =>
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    );

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === ALL || p.category === category) &&
          (!saleOnly || p.price <= PROMOS.valueDeals.maxPrice) &&
          matchesQuery(p, query)
      ),
    [products, category, query, saleOnly]
  );

  // Popular row: popular items in the current filter first, topped up with others
  const popular = useMemo(() => {
    const pop = filtered.filter((p) => p.popular);
    const rest = filtered.filter((p) => !p.popular).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return [...pop, ...rest].slice(0, 3);
  }, [filtered]);

  const selectCategory = (cat, scroll = false) => {
    setCategory(cat);
    setSaleOnly(false);
    if (scroll) scrollToCatalog();
  };

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const clearFilters = () => {
    setCategory(ALL);
    setQuery('');
    setSaleOnly(false);
  };

  return (
    <div className="page" id="top">
      <SplashScreen />
      <DeliveryBar onMore={() => setInfoOpen(true)} />
      <div className="shell">
        <Header
          query={query}
          onQueryChange={setQuery}
          onSearchSubmit={scrollToCatalog}
          onOpenInfo={() => setInfoOpen(true)}
          onLogoClick={clearFilters}
          onOpenMenu={() => setMenuOpen(true)}
        />
        <CategoryNavigation active={category} onSelect={(c) => selectCategory(c)} />

        <PromotionalSection
          popular={popular}
          onView={setViewing}
          onShowSale={() => {
            setCategory(ALL);
            setQuery('');
            setSaleOnly(true);
            scrollToCatalog();
          }}
          onExplore={() => {
            clearFilters();
            scrollToCatalog();
          }}
          onViewAll={() => {
            setSaleOnly(false);
            setQuery('');
            scrollToCatalog();
          }}
        />

        <ProductSection
          ref={catalogRef}
          items={filtered}
          category={category}
          query={query}
          saleOnly={saleOnly}
          sort={sort}
          onSortChange={setSort}
          onClearFilters={clearFilters}
          onView={setViewing}
        />
      </div>

      <Reveal>
        <Footer onSelectCategory={(c) => selectCategory(c, true)} />
      </Reveal>

      <MobileTabBar
        onHome={() => {
          clearFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onShop={scrollToCatalog}
        onMenu={() => setMenuOpen(true)}
      />
      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        activeCategory={category}
        onSelectCategory={(c) => selectCategory(c, true)}
        onOpenInfo={() => setInfoOpen(true)}
      />

      <CartDrawer />
      <WishlistDrawer />
      <ProductModal product={viewing} onClose={() => setViewing(null)} />
      <ShopInfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />
      <Toast />
    </div>
  );
}
