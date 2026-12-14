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
    { to: '/owner/store',     label: 'My Store' },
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

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const links = user ? navByRole[user.role] || [] : [];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* ---------- Header ---------- */}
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
            style={{
              fontWeight: 700,
              fontSize: 18,
              color: 'var(--primary)',
              textDecoration: 'none',
            }}
          >
            ★ StoreRating
          </Link>

          {/* Nav links */}
          <nav className="row" style={{ gap: 4, flex: 1, marginLeft: 32 }}>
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

          {/* Right side: user + logout */}
          {user ? (
            <div className="row" style={{ gap: 12 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{user.name}</div>
                <div className={roleBadgeClass[user.role]}>{user.role}</div>
              </div>
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="row" style={{ gap: 8 }}>
              <Link to="/login"  className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary   btn-sm">Sign up</Link>
            </div>
          )}
        </div>
      </header>

      {/* ---------- Main content ---------- */}
      <main className="container page">{children}</main>
    </div>
  );
}