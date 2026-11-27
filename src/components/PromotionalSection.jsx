import NewDealsCard from './NewDealsCard';
import ValueDealsCard from './ValueDealsCard';
import FeaturedCollectionCard from './FeaturedCollectionCard';
import PopularItems from './PopularItems';
import Reveal from './Reveal';

/**
 * The dashboard grid that mirrors the reference layout:
 *   [ New Deals ] [ Great Value Deals ] [ Discover ]
 *   [ New Deals ] [ Popular Items ─────────────── ]
 */
export default function PromotionalSection({ popular, onShowSale, onExplore, onViewAll, onView }) {
  return (
    <div className="dashboard">
      <Reveal className="dashboard__new" delay={0}>
        <NewDealsCard onView={onView} />
      </Reveal>
      <Reveal className="dashboard__value" delay={90}>
        <ValueDealsCard onShowSale={onShowSale} />
      </Reveal>
      <Reveal className="dashboard__feature" delay={180}>
        <FeaturedCollectionCard onExplore={onExplore} />
      </Reveal>
      <Reveal className="dashboard__popular" delay={260}>
        <PopularItems items={popular} onViewAll={onViewAll} onView={onView} />
      </Reveal>
    </div>
  );
}
