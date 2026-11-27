import { Heart, X } from 'lucide-react';
import Drawer from './Drawer';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function WishlistDrawer() {
  const { drawer, closeDrawer, wishlistProducts, toggleWishlist, addToCart, openDrawer } = useStore();

  const moveAllToCart = () => {
    wishlistProducts.forEach((p) => addToCart(p));
    openDrawer('cart');
  };

  return (
    <Drawer
      open={drawer === 'wishlist'}
      onClose={closeDrawer}
      title="Your Wishlist"
      count={wishlistProducts.length}
      footer={
        wishlistProducts.length > 0 && (
          <button className="dark-btn dark-btn--block" onClick={moveAllToCart}>
            Add all to cart
          </button>
        )
      }
    >
      {wishlistProducts.length === 0 ? (
        <div className="drawer-empty">
          <div className="empty__icon empty__icon--pink">
            <Heart size={30} />
          </div>
          <h3>No favourites yet</h3>
          <p>Tap the heart on any product to save it here.</p>
          <button className="dark-btn" onClick={closeDrawer}>
            Browse products
          </button>
        </div>
      ) : (
        <ul className="line-list">
          {wishlistProducts.map((product) => (
            <li key={product.id} className="line">
              <img src={product.image} alt="" className="line__img" />
              <div className="line__info">
                <p className="line__name">{product.name}</p>
                <p className="line__cat">{product.category}</p>
                <p className="line__price">{formatPrice(product.price)}</p>
              </div>
              <div className="line__end line__end--col">
                <button className="small-dark-btn" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
                <button
                  className="line__remove"
                  onClick={() => toggleWishlist(product)}
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  <X size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
