import { SectionHeading } from '../components/SectionHeading.jsx';

export function AdminPage() {
  const metrics = [
    ['Total Users', '1240'],
    ['Total Movies', '380'],
    ['Total Books', '210'],
    ['Total Reviews', '7420'],
    ['Total Reports', '16']
  ];

  return (
    <div className="grid" style={{ gap: '1.25rem' }}>
      <SectionHeading title="Admin Dashboard" subtitle="Analytics, moderation, and content management." />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        {metrics.map(([label, value]) => (
          <div key={label} className="card" style={{ padding: '1rem' }}>
            <div className="muted">{label}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
