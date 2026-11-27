import { useState } from 'react';
import { ShoppingBasket, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AddToCartButton({ product, className = '', size = 18 }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);
  if (product.soldOut) {
    return (
      <button className={`cart-btn is-soldout ${className}`} disabled aria-label={`${product.name} is sold out`}>
        <ShoppingBasket size={size} />
      </button>
    );
  }
  return (
    <button
      className={`cart-btn ${added ? 'is-added' : ''} ${className}`}
      aria-label={`Add ${product.name} to cart`}
      onClick={(e) => {
        e.stopPropagation();
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1100);
      }}
    >
      {added ? <Check size={size} strokeWidth={2.5} /> : <ShoppingBasket size={size} />}
    </button>
  );
}
