import { Minus, Plus, Trash2, ShoppingBasket, MessageCircle, Truck } from 'lucide-react';
import { DELIVERY } from '../data/site';
import { nextDeliveryLabel } from '../utils/delivery';
import Drawer from './Drawer';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { orderOnWhatsApp } from '../utils/whatsapp';

export default function CartDrawer() {
  const { drawer, closeDrawer, cartLines, cartCount, subtotal, setQty, removeFromCart, clearCart } =
    useStore();

  const footer = cartLines.length ? (
    <>
      <div className="summary">
        <div className="summary__row">
          <span>Items</span>
          <span>{cartCount}</span>
        </div>
        <div className="summary__row summary__row--total">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="delivery-note">
          <Truck size={18} />
          <p>
            <strong>{DELIVERY.message}</strong>
            <span>Next delivery: {nextDeliveryLabel()} · payment arranged on WhatsApp</span>
          </p>
        </div>
      </div>
      <button className="wa-btn" onClick={() => orderOnWhatsApp(cartLines)}>
        <MessageCircle size={20} />
        Checkout via WhatsApp
      </button>
      <div className="drawer__foot-row">
        <button className="ghost-btn" onClick={closeDrawer}>
          Continue shopping
        </button>
        <button className="ghost-btn ghost-btn--danger" onClick={clearCart}>
          Clear cart
        </button>
      </div>
    </>
  ) : null;

  return (
    <Drawer open={drawer === 'cart'} onClose={closeDrawer} title="Your Cart" count={cartCount} footer={footer}>
      {cartLines.length === 0 ? (
        <div className="drawer-empty">
          <div className="empty__icon">
            <ShoppingBasket size={30} />
          </div>
          <h3>Your cart is empty</h3>
          <p>Find something beautiful and add it to your cart.</p>
          <button className="dark-btn" onClick={closeDrawer}>
            Start shopping
          </button>
        </div>
      ) : (
        <ul className="line-list">
          {cartLines.map(({ product, qty }) => (
            <li key={product.id} className="line">
              <img src={product.image} alt="" className="line__img" />
              <div className="line__info">
                <p className="line__name">{product.name}</p>
                <p className="line__cat">
                  {formatPrice(product.price)}
                  {product.priceNote ? ` ${product.priceNote}` : ''} · {product.category}
                </p>
                <div className="qty" aria-label={`Quantity for ${product.name}`}>
                  <button onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease quantity">
                    <Minus size={14} />
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button onClick={() => setQty(product.id, qty + 1)} aria-label="Increase quantity">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <div className="line__end">
                <p className="line__price">{formatPrice(product.price * qty)}</p>
                {qty > 1 && <p className="line__each">{formatPrice(product.price)} each</p>}
                <button
                  className="line__remove"
                  onClick={() => removeFromCart(product.id)}
                  aria-label={`Remove ${product.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
