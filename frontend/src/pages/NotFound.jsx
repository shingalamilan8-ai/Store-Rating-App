import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 0' }}>
      <h1 style={{ margin: 0 }}>404</h1>
      <p className="muted">Page not found</p>
      <Link to="/" className="btn btn-primary">Go home</Link>
    </div>
  );
}