import { Star } from 'lucide-react';

export default function Rating({ value, className = '' }) {
  if (!value) return null;
  return (
    <span className={`rating-chip ${className}`} aria-label={`Rated ${value} out of 5`}>
      <Star size={12} fill="currentColor" strokeWidth={0} />
      {value.toFixed(1)}
    </span>
  );
}
