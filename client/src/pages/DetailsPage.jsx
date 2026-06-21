import { useParams } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { ReviewCard } from '../components/ReviewCard.jsx';

export function DetailsPage() {
  const { type, id } = useParams();
  const reviews = [
    { title: 'Immersive', content: 'Strong pacing and memorable performances.', rating: 5, user: 'Maya' },
    { title: 'A thoughtful read', content: 'Beautiful structure and lasting emotional payoff.', rating: 4, user: 'Aarav' }
  ];

  return (
    <div className="grid" style={{ gap: '1.5rem' }}>
      <section className="card" style={{ padding: '1.25rem' }}>
        <SectionHeading title={`${type === 'book' ? 'Book' : 'Movie'} Details`} subtitle={`Item ID: ${id}`} />
        <p className="muted">Full description, trailer/author section, cast or related books, ratings breakdown, and community reviews belong here.</p>
      </section>
      <section>
        <SectionHeading title="Reviews" subtitle="Latest, highest rated, and most liked views can be layered here." />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {reviews.map((review) => <ReviewCard key={review.title} review={review} />)}
        </div>
      </section>
    </div>
  );
}
