export function ReviewCard({ review }) {
  return (
    <article className="card" style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <strong>{review.title}</strong>
        <span>{review.rating} / 5</span>
      </div>
      <p className="muted">{review.content}</p>
      <div className="muted" style={{ fontSize: '0.9rem' }}>By {review.user}</div>
    </article>
  );
}
