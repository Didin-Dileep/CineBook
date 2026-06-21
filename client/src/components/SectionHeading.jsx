export function SectionHeading({ title, subtitle }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="muted" style={{ margin: 0 }}>{subtitle}</p> : null}
    </div>
  );
}
