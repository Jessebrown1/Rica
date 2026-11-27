import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function HeartButton({ product, className = '' }) {
  const { isWished, toggleWishlist } = useStore();
  const active = isWished(product.id);
  return (
    <button
      className={`heart-btn ${active ? 'is-active' : ''} ${className}`}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(product);
      }}
    >
      <Heart size={17} fill={active ? 'currentColor' : 'none'} strokeWidth={2} />
    </button>
  );
}
