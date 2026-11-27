import { useEffect } from 'react';
import { X, ChevronRight, Heart, ShoppingBasket, Store, MessageCircle, Phone, Music2, Moon } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useStore } from '../context/StoreContext';
import { useTheme } from '../context/ThemeContext';
import { useProducts } from '../context/ProductsContext';
import { CATEGORY_ICONS } from '../data/categoryIcons';
import { BRAND, DELIVERY } from '../data/site';
import { nextDeliveryLabel } from '../utils/delivery';
import InstallAppButton from './InstallAppButton';
import { whatsappLink } from '../utils/whatsapp';

export default function MobileMenu({ open, onClose, activeCategory, onSelectCategory, onOpenInfo }) {
  const { wishlist, cartCount, openDrawer } = useStore();
  const { isDark } = useTheme();
  const { products, categories: CATEGORIES } = useProducts();
  const countFor = (cat) =>
    cat === 'All Products' ? products.length : products.filter((p) => p.category === cat).length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open, onClose]);

  let i = 0; // stagger index
  const item = () => ({ style: { '--i': i++ } });

  return (
    <div className={`mmenu-root ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="mmenu" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="mmenu__head">
          <Logo onClick={onClose} />
          <button className="circle-btn circle-btn--grey circle-btn--sm" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <div className="mmenu__body">
          <div className="mmenu__hero mm-item" {...item()}>
            <p className="mmenu__hero-kicker">Welcome to</p>
            <p className="mmenu__hero-title">{BRAND.name}</p>
            <p className="mmenu__hero-tag">{BRAND.tagline}</p>
            <p className="mmenu__hero-delivery">
              🚚 {DELIVERY.day} deliveries only · next: {nextDeliveryLabel()}
            </p>
            <a
              className="mmenu__hero-cta"
              href={whatsappLink(`Hello ${BRAND.name}! I'd like to place an order.`)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> Order on WhatsApp
            </a>
          </div>

          <div className="mmenu__quick">
            <button className="mm-tile mm-item" {...item()} onClick={() => { onClose(); openDrawer('wishlist'); }}>
              <span className="mm-tile__icon mm-tile__icon--pink"><Heart size={18} /></span>
              Wishlist
              {wishlist.length > 0 && <span className="mm-tile__count">{wishlist.length}</span>}
            </button>
            <button className="mm-tile mm-item" {...item()} onClick={() => { onClose(); openDrawer('cart'); }}>
              <span className="mm-tile__icon"><ShoppingBasket size={18} /></span>
              Cart
              {cartCount > 0 && <span className="mm-tile__count">{cartCount}</span>}
            </button>
            <button className="mm-tile mm-item" {...item()} onClick={() => { onClose(); onOpenInfo(); }}>
              <span className="mm-tile__icon"><Store size={18} /></span>
              Shop Info
            </button>
          </div>

          <p className="mmenu__label mm-item" {...item()}>Shop by category</p>
          <ul className="mmenu__cats">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat];
              return (
                <li key={cat} className="mm-item" {...item()}>
                  <button
                    className={`mm-cat ${activeCategory === cat ? 'is-active' : ''}`}
                    onClick={() => { onSelectCategory(cat); onClose(); }}
                  >
                    <span className="mm-cat__icon">{Icon && <Icon size={18} />}</span>
                    <span className="mm-cat__name">{cat}</span>
                    <span className="mm-cat__count">{countFor(cat)}</span>
                    <ChevronRight size={16} className="mm-cat__chev" />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mmenu__row mm-item" {...item()}>
            <span className="mm-cat__icon"><Moon size={18} /></span>
            <span className="mm-cat__name">Dark mode</span>
            <span className="mmenu__row-state">{isDark ? 'On' : 'Off'}</span>
            <ThemeToggle variant="switch" />
          </div>

          <InstallAppButton className="mm-item" style={{ '--i': i++ }} />

          <div className="mmenu__contact mm-item" {...item()}>
            <a href={BRAND.phoneHref}><Phone size={16} /> {BRAND.phoneDisplay}</a>
            <a href={BRAND.tiktokUrl} target="_blank" rel="noreferrer"><Music2 size={16} /> TikTok</a>
          </div>
        </div>
      </aside>
    </div>
  );
}
