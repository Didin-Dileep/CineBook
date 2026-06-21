import { MediaCard } from '../components/MediaCard.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';

const items = [
  { id: 1, title: 'Moonlit Echoes', language: 'English', rating: 4.8, releaseYear: 2024 },
  { id: 2, title: 'Manjil Vazhikal', language: 'Malayalam', rating: 4.6, releaseYear: 2023 },
  { id: 1, title: 'The Last Review', language: 'English', author: 'Ava Stone', rating: 4.7 },
  { id: 2, title: 'Orma', language: 'Malayalam', author: 'Nivedita', rating: 4.5 }
];

export function BrowsePage() {
  return (
    <div className="grid" style={{ gap: '1.25rem' }}>
      <SectionHeading title="Browse Library" subtitle="Search, filter, and discover by language, genre, rating, year, and author." />
      <div className="card" style={{ padding: '1rem', display: 'grid', gap: '1rem' }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          <input className="input" placeholder="Search movies, books, reviews" />
          <select className="input"><option>Language</option></select>
          <select className="input"><option>Genre</option></select>
          <select className="input"><option>Rating</option></select>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {items.map((item, index) => <MediaCard key={`${item.title}-${index}`} item={item} type={item.author ? 'book' : 'movie'} />)}
        </div>
      </div>
    </div>
  );
}
