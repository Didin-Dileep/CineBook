import { SectionHeading } from '../components/SectionHeading.jsx';

export function ProfilePage() {
  return (
    <div className="grid" style={{ gap: '1.25rem' }}>
      <section className="card" style={{ padding: '1.25rem' }}>
        <SectionHeading title="My Profile" subtitle="Manage your bio, avatar, password, and review history." />
        <p className="muted">Profile picture, username, join date, review count, favorites, and account settings belong here.</p>
      </section>
    </div>
  );
}
