import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { PROMOS } from '../data/site';
import { formatPrice } from '../utils/format';
import Rating from './Rating';
import HeartButton from './HeartButton';
import AddToCartButton from './AddToCartButton';
import SmartImage from './SmartImage';

export default function NewDealsCard({ onView }) {
  const { products } = useProducts();
  const featured = products.filter((p) => p.featured);
  const [rawIndex, setIndex] = useState(0);
  const index = featured.length ? rawIndex % featured.length : 0;
  const [dir, setDir] = useState('next');
  if (!featured.length) return null;

  const go = (step) => {
    setDir(step > 0 ? 'next' : 'prev');
    setIndex((i) => (i + step + featured.length) % featured.length);
  };
  const product = featured[index];

  return (
    <section className="promo promo--new" aria-roledescription="carousel" aria-label="New deals">
      <h2 className="promo__title">{PROMOS.newDeals.title}</h2>

      <div className="deck">
        <div className="deck__ghost" aria-hidden="true" />
        <article
          key={product.id}
          className={`deck__card slide-${dir}`}
          onClick={() => onView(product)}
          aria-label={`${index + 1} of ${featured.length}: ${product.name}`}
        >
          <div className="deck__head">
            <div>
              <p className="deck__price">
                {formatPrice(product.price)}
                {product.priceNote && <small>{product.priceNote}</small>}
              </p>
              <p className="deck__name">{product.name}</p>
            </div>
            <Rating value={product.rating} className="rating-chip--white" />
          </div>

          <div className="deck__media">
            <SmartImage
              src={product.image}
              alt={product.name}
              className={product.blend ? 'img-blend' : ''}
              position={product.imagePosition}
            />
          </div>

          <div className="deck__actions">
            <HeartButton product={product} className="heart-btn--lg" />
            <AddToCartButton product={product} className="cart-btn--lg cart-btn--soft" size={20} />
          </div>
        </article>
      </div>

      <div className="slider-bar">
        <button className="slider-bar__btn" onClick={() => go(-1)} aria-label="Previous deal">
          <ArrowLeft size={20} />
        </button>
        <span className="slider-bar__text">
          Slide left and right
          <span className="slider-dots" aria-hidden="true">
            {featured.map((p, i) => (
              <i key={p.id} className={i === index ? 'is-on' : ''} />
            ))}
          </span>
        </span>
        <button
          className="slider-bar__btn slider-bar__btn--dark"
          onClick={() => go(1)}
          aria-label="Next deal"
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
}
