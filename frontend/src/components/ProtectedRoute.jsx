import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, token, loading } = useAuth();
  const location = useLocation();

  // Still reading localStorage — render nothing to avoid flicker
  if (loading) {
    return <div style={{ padding: 40 }}>Loading…</div>;
  }

  if (!token || !user) {
    // Save where they wanted to go, so we can send them there after login
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div style={{ padding: 40, maxWidth: 600 }}>
        <h2 style={{ marginTop: 0 }}>403 — Access denied</h2>
        <p>
          Your role (<strong>{user.role}</strong>) is not allowed to view this page.
        </p>
      </div>
    );
  }

  return children;
}