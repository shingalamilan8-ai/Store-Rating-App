import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const navByRole = {
  ADMIN: [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/users',     label: 'Users' },
    { to: '/admin/stores',    label: 'Stores' },
    { to: '/change-password', label: 'Change Password' },
  ],
  USER: [
    { to: '/user/stores',     label: 'Stores' },
    { to: '/change-password', label: 'Change Password' },
  ],
  OWNER: [
    { to: '/owner/store',     label: 'My Stores' },
    { to: '/change-password', label: 'Change Password' },
  ],
};

const roleBadgeClass = {
  ADMIN: 'badge badge-admin',
  USER:  'badge badge-user',
  OWNER: 'badge badge-owner',
};

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/login', { replace: true, state: {} });
  };

  const links = user ? navByRole[user.role] || [] : [];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <header
        style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div className="container row-between" style={{ height: 64 }}>
          {/* Brand */}
          <Link
            to="/"
            style={{ fontWeight: 700, fontSize: 18, color: 'var(--primary)', textDecoration: 'none' }}
          >
            ★ StoreRating
          </Link>

          {/* Desktop nav */}
          <nav className="row desktop-nav" style={{ gap: 4, flex: 1, marginLeft: 32 }}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                style={({ isActive }) => ({
                  padding: '8px 12px',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  background: isActive ? 'var(--primary-light)' : 'transparent',
                  textDecoration: 'none',
                })}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop user area */}
          {user ? (
            <div className="row desktop-user" style={{ gap: 12 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{user.name}</div>
                <div className={roleBadgeClass[user.role]}>{user.role}</div>
              </div>
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="row desktop-user" style={{ gap: 8 }}>
              <Link to="/login"  className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary   btn-sm">Sign up</Link>
            </div>
          )}

          {/* Hamburger (mobile only) */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            type="button"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <div className="mobile-nav">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {l.label}
              </NavLink>
            ))}

            {user ? (
              <div className="mobile-user">
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{user.name}</div>
                  <div className={roleBadgeClass[user.role]}>{user.role}</div>
                </div>
                <Button variant="secondary" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="mobile-user">
                <Link to="/login"  className="btn btn-secondary btn-sm" onClick={closeMenu}>Login</Link>
                <Link to="/signup" className="btn btn-primary btn-sm" onClick={closeMenu}>Sign up</Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="container page">{children}</main>
    </div>
  );
}