import { ArrowUpRight } from 'lucide-react';
import { PROMOS } from '../data/site';
import SmartImage from './SmartImage';

export default function FeaturedCollectionCard({ onExplore }) {
  const { title, subtitle, image, imageAlt, cta } = PROMOS.featuredCollection;
  return (
    <section className="promo promo--feature">
      <h2 className="promo__title promo__title--sm">{title}</h2>
      <p className="promo__sub">{subtitle}</p>
      <div className="promo--feature__media">
        <SmartImage src={image} alt={imageAlt} />
      </div>
      <button className="cta-bar" onClick={onExplore}>
        <span>{cta}</span>
        <span className="cta-bar__circle">
          <ArrowUpRight size={20} />
        </span>
      </button>
    </section>
  );
}
