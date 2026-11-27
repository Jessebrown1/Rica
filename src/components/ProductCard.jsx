import { formatPrice, discountPercent } from '../utils/format';
import Rating from './Rating';
import HeartButton from './HeartButton';
import AddToCartButton from './AddToCartButton';
import SmartImage from './SmartImage';
import useInView from '../hooks/useInView';

const TONES = ['rose', 'plum', 'mist', 'blush'];

export default function ProductCard({ product, index = 0, onView, style }) {
  const tone = product.tone || TONES[index % TONES.length];
  const off = discountPercent(product);
  const [ref, inView] = useInView();

  return (
    <article
      ref={ref}
      className={`pcard pcard--${tone} ${inView ? 'is-in' : ''} ${product.soldOut ? 'is-soldout' : ''}`}
      style={{ '--d': `${(index % 4) * 80}ms`, ...style }}
      onClick={() => onView(product)}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onView(product)}
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
    >
      <div className="pcard__media">
        <SmartImage
          src={product.image}
          alt=""
          loading="lazy"
          className={product.blend ? 'img-blend' : ''}
          position={product.imagePosition}
        />
      </div>

      <div className="pcard__top">
        <h3 className="pcard__name">{product.name}</h3>
        <div className="pcard__top-right">
          <Rating value={product.rating} />
          <HeartButton product={product} />
        </div>
      </div>

      {product.soldOut ? (
        <span className="pcard__off pcard__soldout">Sold out</span>
      ) : (
        off > 0 && <span className="pcard__off">-{off}%</span>
      )}

      <div className="pcard__bottom">
        <span className="pcard__price">
          Buy {formatPrice(product.price)}
          {product.priceNote && <small>{product.priceNote}</small>}
          {off > 0 && <s>{formatPrice(product.oldPrice)}</s>}
        </span>
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
