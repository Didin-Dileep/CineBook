export function StatCard({ label, value }) {
  return (
    <div className="card" style={{ padding: '1.2rem' }}>
      <div className="muted" style={{ fontSize: '0.9rem' }}>{label}</div>
      <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.35rem' }}>{value}</div>
    </div>
  );
}
