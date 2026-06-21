import { Link } from 'react-router-dom';

export function MediaCard({ item, type }) {
  return (
    <Link to={`/details/${type}/${item.id}`} className="card" style={{ display: 'block' }}>
      <div style={{ aspectRatio: '3 / 4', background: 'linear-gradient(135deg, rgba(255,179,71,0.25), rgba(110,231,249,0.16))' }} />
      <div style={{ padding: '1rem' }}>
        <div style={{ fontWeight: 700 }}>{item.title || item.name}</div>
        <div className="muted" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {item.language} {item.author ? `• ${item.author}` : `• ${item.releaseYear || item.year}`}
        </div>
        <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Rating: {item.rating || item.averageRating}</div>
      </div>
    </Link>
  );
}
