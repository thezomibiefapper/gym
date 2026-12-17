import { Star } from './Icons';

/** Five-star row with a fractional amber fill. */
export function Stars({ value }: { value: number }) {
  const row = Array.from({ length: 5 }, (_, i) => <Star key={i} />);
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      <span className="stars-row">{row}</span>
      <span className="stars-row stars-fill" style={{ width: `${(value / 5) * 100}%` }}>
        {row}
      </span>
    </span>
  );
}
