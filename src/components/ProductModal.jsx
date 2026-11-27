import { useEffect, useState } from 'react';
import { Minus, Plus, MessageCircle, Truck } from 'lucide-react';
import { DELIVERY } from '../data/site';
import { nextDeliveryLabel } from '../utils/delivery';
import Modal from './Modal';
import Rating from './Rating';
import HeartButton from './HeartButton';
import { useStore } from '../context/StoreContext';
import { formatPrice, discountPercent } from '../utils/format';
import { askAboutProduct } from '../utils/whatsapp';

export default function ProductModal({ product, onClose }) {
  const { addToCart, openDrawer } = useStore();
  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [product]);

  if (!product) return null;
  const off = discountPercent(product);

  return (
    <Modal open={!!product} onClose={onClose} label={product.name} className="pmodal">
      <div className="pmodal__media">
        <img
          src={product.image}
          alt={product.name}
          style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
        />
        {off > 0 && <span className="pcard__off">-{off}%</span>}
      </div>
      <div className="pmodal__info">
        <p className="pmodal__cat">{product.category}</p>
        <h2 className="pmodal__name">{product.name}</h2>
        <div className="pmodal__row">
          <Rating value={product.rating} className="rating-chip--grey" />
          <HeartButton product={product} className="heart-btn--grey" />
        </div>
        <p className="pmodal__price">
          {formatPrice(product.price)}
          {product.priceNote && <small>{product.priceNote}</small>}
          {off > 0 && <s>{formatPrice(product.oldPrice)}</s>}
        </p>
        <p className="pmodal__desc">{product.description}</p>
        <p className="pmodal__delivery">
          <Truck size={16} /> {DELIVERY.message} Next: <strong>{nextDeliveryLabel()}</strong>
        </p>

        <div className="pmodal__buy">
          <div className="qty qty--lg">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <Minus size={16} />
            </button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
              <Plus size={16} />
            </button>
          </div>
          <button
            className="dark-btn dark-btn--grow"
            disabled={product.soldOut}
            onClick={() => {
              addToCart(product, qty);
              onClose();
              openDrawer('cart');
            }}
          >
            {product.soldOut ? 'Sold out' : `Add to cart · ${formatPrice(product.price * qty)}`}
          </button>
        </div>
        <a className="wa-link" href={askAboutProduct(product)} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> Ask about this item on WhatsApp
        </a>
      </div>
    </Modal>
  );
}
