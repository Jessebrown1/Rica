import { useEffect, useState } from 'react';
import { Home, LayoutGrid, Heart, ShoppingBasket, Menu } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function MobileTabBar({ onHome, onShop, onMenu }) {
  const { wishlist, cartCount, openDrawer, drawer, cartPulse } = useStore();
  const [bump, setBump] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!cartPulse) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [cartPulse]);

  // tuck the bar away while scrolling down, bring it back on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tabs = [
    { key: 'home', label: 'Home', icon: Home, onClick: onHome },
    { key: 'shop', label: 'Shop', icon: LayoutGrid, onClick: onShop },
    { key: 'wishlist', label: 'Saved', icon: Heart, onClick: () => openDrawer('wishlist'), count: wishlist.length, active: drawer === 'wishlist' },
    { key: 'cart', label: 'Cart', icon: ShoppingBasket, onClick: () => openDrawer('cart'), count: cartCount, active: drawer === 'cart', bump },
    { key: 'menu', label: 'Menu', icon: Menu, onClick: onMenu },
  ];

  return (
    <nav className={`tabbar ${hidden ? 'is-hidden' : ''}`} aria-label="Mobile navigation">
      {tabs.map(({ key, label, icon: Icon, onClick, count, active, bump: b }) => (
        <button key={key} className={`tabbar__btn ${active ? 'is-active' : ''} ${b ? 'is-bump' : ''}`} onClick={onClick}>
          <span className="tabbar__icon">
            <Icon size={21} />
            {count > 0 && <span className="tabbar__count">{count}</span>}
          </span>
          <span className="tabbar__label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
