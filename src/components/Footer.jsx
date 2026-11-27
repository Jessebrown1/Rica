import { MessageCircle, Phone, Music2, Sparkles, Truck } from 'lucide-react';
import Logo from './Logo';
import { useProducts } from '../context/ProductsContext';
import { BRAND, DELIVERY } from '../data/site';
import { whatsappLink } from '../utils/whatsapp';

export default function Footer({ onSelectCategory }) {
  const year = new Date().getFullYear();
  const { categories: CATEGORIES } = useProducts();
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <Logo variant="light" />
          <p className="footer__tagline">
            <Sparkles size={14} /> {BRAND.tagline}
          </p>
          <p className="footer__blurb">
            Kitchen appliances, home essentials, hair tools and gadgets — beautiful things for you and your home.
          </p>
        </div>

        <div>
          <h4>Shop</h4>
          <ul className="footer__links">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button onClick={() => onSelectCategory(c)}>{c}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer__links">
            <li>
              <a href={BRAND.phoneHref}>
                <Phone size={15} /> {BRAND.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappLink(`Hello ${BRAND.name}!`)} target="_blank" rel="noreferrer">
                <MessageCircle size={15} /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={BRAND.tiktokUrl} target="_blank" rel="noreferrer">
                <Music2 size={15} /> TikTok: {BRAND.tiktokHandle}
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__cta">
          <p className="footer__delivery">
            <Truck size={15} /> {DELIVERY.message}
          </p>
          <h4>Call / Text to order</h4>
          <a className="footer__phone" href={BRAND.phoneHref}>
            {BRAND.phoneDisplay}
          </a>
          <a className="wa-btn wa-btn--sm" href={whatsappLink(`Hello ${BRAND.name}! I'd like to place an order.`)} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Order Now
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {year} {BRAND.name}. All rights reserved.</span>
        <span className="footer__note">
          Prices may change — confirm availability on WhatsApp.
        </span>
      </div>
    </footer>
  );
}
