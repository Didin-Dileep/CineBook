import { SectionHeading } from '../components/SectionHeading.jsx';
import { StatCard } from '../components/StatCard.jsx';
import { MediaCard } from '../components/MediaCard.jsx';
import { ReviewCard } from '../components/ReviewCard.jsx';

const featured = {
  movie: { id: 1, title: 'Moonlit Echoes', language: 'English', releaseYear: 2024, rating: 4.8 },
  book: { id: 1, title: 'The Last Review', author: 'Ava Stone', language: 'English', rating: 4.7 }
};

const stats = [
  ['Total Users', '12.4K'],
  ['Total Movies', '3.2K'],
  ['Total Books', '2.1K'],
  ['Total Reviews', '84.5K']
];

const reviews = [
  { title: 'Beautifully restrained', content: 'A poetic, emotional film that lingers long after the credits.', rating: 5, user: 'Maya' },
  { title: 'Thoughtful and intimate', content: 'A sharp exploration of how stories shape who we become.', rating: 5, user: 'Aarav' }
];

export function HomePage() {
  return (
    <div className="grid" style={{ gap: '2rem' }}>
      <section className="hero">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}>
          <div>
            <div className="muted" style={{ textTransform: 'uppercase', letterSpacing: '0.2em' }}>CineBook Review Hub</div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 7vw, 5.4rem)', margin: '0.4rem 0' }}>Discover, Review, and Share Your Favorite Movies and Books</h1>
            <p className="muted" style={{ fontSize: '1.08rem', maxWidth: 680 }}>
              A premium review platform blending the best of streaming discovery and literary communities.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <button className="button primary">Start Exploring</button>
              <button className="button secondary">Join the Community</button>
            </div>
          </div>
          <div className="card" style={{ padding: '1.25rem' }}>
            <SectionHeading title="Featured Picks" subtitle="A spotlight movie and book to begin with." />
            <div className="grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <MediaCard item={featured.movie} type="movie" />
              <MediaCard item={featured.book} type="book" />
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading title="Trending Media" subtitle="Popular with readers and viewers this week." />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          <MediaCard item={{ id: 1, title: 'Moonlit Echoes', language: 'English', rating: 4.8, releaseYear: 2024 }} type="movie" />
          <MediaCard item={{ id: 2, title: 'Manjil Vazhikal', language: 'Malayalam', rating: 4.6, releaseYear: 2023 }} type="movie" />
          <MediaCard item={{ id: 1, title: 'The Last Review', language: 'English', author: 'Ava Stone', rating: 4.7 }} type="book" />
          <MediaCard item={{ id: 2, title: 'Orma', language: 'Malayalam', author: 'Nivedita', rating: 4.5 }} type="book" />
        </div>
      </section>

      <section>
        <SectionHeading title="Platform Stats" subtitle="Live platform growth and activity." />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          {stats.map(([label, value]) => <StatCard key={label} label={label} value={value} />)}
        </div>
      </section>

      <section>
        <SectionHeading title="Popular Reviews" subtitle="What the community is saying right now." />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {reviews.map((review) => <ReviewCard key={review.title} review={review} />)}
        </div>
      </section>

      <section className="card" style={{ padding: '1.25rem' }}>
        <SectionHeading title="Newsletter" subtitle="Get trending titles and review highlights by email." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.75rem' }}>
          <input className="input" placeholder="Email address" />
          <button className="button primary">Subscribe</button>
        </div>
      </section>
    </div>
  );
}
