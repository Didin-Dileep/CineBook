import { Outlet, NavLink } from 'react-router-dom';
import { FiMoon, FiSun, FiSearch } from 'react-icons/fi';

import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  ['/', 'Home'],
  ['/browse', 'Browse'],
  ['/profile', 'Profile'],
  ['/admin', 'Admin']
];

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuth();

  return (
    <div>
      <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 20 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem 0' }}>
          <div>
            <div style={{ fontWeight: 800, letterSpacing: '0.08em' }}>CineBook</div>
            <div className="muted" style={{ fontSize: '0.85rem' }}>Discover, Review, and Share</div>
          </div>
          <nav style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {navItems.map(([to, label]) => (
              <NavLink key={to} to={to} style={({ isActive }) => ({ opacity: isActive ? 1 : 0.72, fontWeight: 600 })}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="button secondary" type="button" aria-label="search">
              <FiSearch />
            </button>
            <button className="button secondary" type="button" onClick={toggleTheme}>
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            {isAuthenticated ? (
              <button className="button primary" type="button" onClick={logout}>Logout</button>
            ) : (
              <NavLink className="button primary" to="/auth">Login</NavLink>
            )}
          </div>
        </div>
      </header>
      <main className="container" style={{ padding: '2rem 0 4rem' }}>
        <Outlet />
      </main>
    </div>
  );
}
