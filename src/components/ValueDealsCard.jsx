import { Tag } from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { PROMOS } from '../data/site';
import { formatPrice } from '../utils/format';
import SmartImage from './SmartImage';

export default function ValueDealsCard({ onShowSale }) {
  const { title, lines, image, imageAlt } = PROMOS.valueDeals;
  const { products } = useProducts();
  const lowestPrice = products.length ? Math.min(...products.map((p) => p.price)) : 0;
  return (
    <section className="promo promo--value">
      <div className="promo--value__text">
        <h2 className="promo__title promo__title--xl">{title}</h2>
        {lines.map((l) => (
          <p key={l} className="promo__line">
            {l}
          </p>
        ))}
      </div>

      <SmartImage className="promo--value__img" src={image} alt={imageAlt} />

      <button className="sale-pill" onClick={onShowSale}>
        <Tag size={16} className="sale-pill__icon" />
        Items from {formatPrice(lowestPrice)}
      </button>
    </section>
  );
}
