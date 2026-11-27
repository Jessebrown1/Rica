import { useEffect, useRef, useState } from 'react';
import { Heart, ShoppingBasket, MessageCircle, Store, ShoppingBag, Info, Phone, Menu } from 'lucide-react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/site';
import { whatsappLink } from '../utils/whatsapp';

export default function Header({ query, onQueryChange, onSearchSubmit, onOpenInfo, onLogoClick, onOpenMenu }) {
  const { cartCount, wishlist, openDrawer, cartPulse } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const menuRef = useRef(null);

  // little bounce on the cart button whenever something is added
  useEffect(() => {
    if (!cartPulse) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [cartPulse]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !menuRef.current?.contains(e.target))
        setMenuOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [menuOpen]);

  const contactHref = whatsappLink(`Hello ${BRAND.name}! I have a question.`);

  return (
    <header className="header">
      <Logo onClick={onLogoClick} />

      <div className="header__search">
        <SearchBar query={query} onChange={onQueryChange} onSubmit={onSearchSubmit} />
      </div>

      <nav className="header__actions" aria-label="Shop actions">
        <a className="pill-btn hide-md" href={contactHref} target="_blank" rel="noreferrer">
          Contact
        </a>
        <button className="pill-btn pill-btn--icon hide-lg" onClick={onOpenInfo}>
          <Store size={17} />
          Shop Info
        </button>

        <ThemeToggle />

        <button
          className="circle-btn circle-btn--white hide-sm"
          onClick={() => openDrawer('wishlist')}
          aria-label={`Wishlist, ${wishlist.length} items`}
        >
          <Heart size={20} className="icon-heart" fill="currentColor" />
          {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
        </button>

        <button
          className={`circle-btn circle-btn--grey hide-sm ${bump ? 'is-bump' : ''}`}
          onClick={() => openDrawer('cart')}
          aria-label={`Cart, ${cartCount} items`}
        >
          <ShoppingBasket size={20} />
          {cartCount > 0 && <span className="badge badge--dark">{cartCount}</span>}
        </button>

        <div className="account hide-md" ref={menuRef}>
          <button
            className="avatar"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label="Account menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            R
          </button>
          {menuOpen && (
            <div className="account__menu" role="menu">
              <p className="account__hello">
                Welcome to <strong>{BRAND.name}</strong>
              </p>
              <button role="menuitem" onClick={() => { openDrawer('wishlist'); setMenuOpen(false); }}>
                <Heart size={16} /> My Wishlist <span>{wishlist.length}</span>
              </button>
              <button role="menuitem" onClick={() => { openDrawer('cart'); setMenuOpen(false); }}>
                <ShoppingBag size={16} /> My Cart <span>{cartCount}</span>
              </button>
              <button role="menuitem" onClick={() => { onOpenInfo(); setMenuOpen(false); }}>
                <Info size={16} /> Shop Info
              </button>
              <a role="menuitem" href={contactHref} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
              <a role="menuitem" href={BRAND.phoneHref}>
                <Phone size={16} /> Call {BRAND.phoneDisplay}
              </a>
            </div>
          )}
        </div>

        <button className="menu-btn show-md" onClick={onOpenMenu} aria-label="Open menu">
          <Menu size={22} />
        </button>
      </nav>
    </header>
  );
}
