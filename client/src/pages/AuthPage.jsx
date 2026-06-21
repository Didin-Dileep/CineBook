export function AuthPage() {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
      <form className="card" style={{ padding: '1.25rem' }}>
        <h2 className="section-title">Create Account</h2>
        <div className="grid">
          <input className="input" placeholder="Full Name" />
          <input className="input" placeholder="Username" />
          <input className="input" placeholder="Email" type="email" />
          <input className="input" placeholder="Password" type="password" />
          <input className="input" placeholder="Confirm Password" type="password" />
          <button className="button primary">Register</button>
        </div>
      </form>
      <form className="card" style={{ padding: '1.25rem' }}>
        <h2 className="section-title">Login</h2>
        <div className="grid">
          <input className="input" placeholder="Email" type="email" />
          <input className="input" placeholder="Password" type="password" />
          <label className="muted" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" /> Remember me
          </label>
          <button className="button primary">Login</button>
          <button className="button secondary" type="button">Forgot Password</button>
        </div>
      </form>
    </div>
  );
}
