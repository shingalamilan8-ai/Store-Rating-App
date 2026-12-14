export default function StarRating({ value = 0, max = 5, showNumber = true }) {
  const full = Math.round(value);
  const stars = '★'.repeat(full) + '☆'.repeat(max - full);
  return (
    <span className="stars" style={{ fontSize: 14 }}>
      {stars}
      {showNumber && <span className="muted text-sm" style={{ marginLeft: 8 }}>({value.toFixed(1)})</span>}
    </span>
  );
}