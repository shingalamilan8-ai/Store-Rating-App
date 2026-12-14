import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import { useFlash } from '../../hooks/useFlash';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [flash] = useFlash();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get('/admin/dashboard');
        setStats(data);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    })();
  }, []);

  return (
    <div className="stack">
      <div className="row-between">
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <span className="muted text-sm">Real-time overview of the platform</span>
      </div>

      {flash && <div className="alert alert-success">{flash}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="stat-grid">
        <StatCard label="Total Users"   value={stats?.totalUsers}   to="/admin/users" />
        <StatCard label="Total Stores"  value={stats?.totalStores}  to="/admin/stores" />
        <StatCard label="Total Ratings" value={stats?.totalRatings} />
      </div>

      <Card title="Quick actions">
        <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
          <Link to="/admin/users"  className="btn btn-secondary">Manage users</Link>
          <Link to="/admin/stores" className="btn btn-secondary">Manage stores</Link>
        </div>
      </Card>
    </div>
  );
}

function StatCard({ label, value, to }) {
  const content = (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value ?? '—'}</div>
    </div>
  );
  return to ? <Link to={to} style={{ textDecoration: 'none' }}>{content}</Link> : content;
}