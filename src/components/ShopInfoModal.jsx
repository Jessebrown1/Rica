import { MessageCircle, Phone, ShoppingBasket, Send, Music2, Truck, CalendarDays } from 'lucide-react';
import Modal from './Modal';
import Logo from './Logo';
import { BRAND, DELIVERY } from '../data/site';
import { nextDeliveryLabel } from '../utils/delivery';
import InstallAppButton from './InstallAppButton';
import { whatsappLink } from '../utils/whatsapp';

export default function ShopInfoModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} label="Shop information" className="infomodal">
      <div className="infomodal__brand">
        <Logo variant="light" />
        <p>{BRAND.tagline}</p>
      </div>
      <div className="infomodal__body">
        <div className="delivery-card">
          <span className="delivery-card__icon"><Truck size={22} /></span>
          <div>
            <p className="delivery-card__title">Saturday deliveries only</p>
            <p className="delivery-card__text">
              {DELIVERY.message} Order any day of the week — we deliver on {DELIVERY.day}.
            </p>
            <p className="delivery-card__next">
              <CalendarDays size={14} /> Next delivery: <strong>{nextDeliveryLabel()}</strong>
            </p>
          </div>
        </div>

        <h3>How to order</h3>
        <ol className="steps">
          <li>
            <span><ShoppingBasket size={18} /></span>
            Add your favourite items to the cart.
          </li>
          <li>
            <span><Send size={18} /></span>
            <p>
              Tap <strong>Checkout via WhatsApp</strong> — your order is written for you.
            </p>
          </li>
          <li>
            <span><MessageCircle size={18} /></span>
            We confirm availability and payment, then deliver on {DELIVERY.day}.
          </li>
        </ol>

        <InstallAppButton />

        <h3>Get in touch</h3>
        <div className="info-links">
          <a href={whatsappLink(`Hello ${BRAND.name}!`)} target="_blank" rel="noreferrer" className="info-link info-link--wa">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a href={BRAND.phoneHref} className="info-link">
            <Phone size={18} /> {BRAND.phoneDisplay}
          </a>
          <a href={BRAND.tiktokUrl} target="_blank" rel="noreferrer" className="info-link">
            <Music2 size={18} /> TikTok
          </a>
        </div>
      </div>
    </Modal>
  );
}
