import { BRAND } from '../data/site';

export default function Logo({ variant = 'dark', onClick }) {
  return (
    <a
      href="#top"
      className={`logo logo--${variant}`}
      aria-label={`${BRAND.name} — home`}
      onClick={onClick}
    >
      <span className="logo__script">Rica&rsquo;s</span>
      <span className="logo__caps">Collections</span>
    </a>
  );
}
