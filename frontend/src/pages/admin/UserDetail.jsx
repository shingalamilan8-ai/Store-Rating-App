import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import StarRating from '../../components/StarRating';

const roleBadgeClass = {
  ADMIN: 'badge badge-admin',
  USER:  'badge badge-user',
  OWNER: 'badge badge-owner',
};

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get(`/admin/users/${id}`);
        setUser(data);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    })();
  }, [id]);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!user) return <div className="muted">Loading…</div>;

  return (
    <div className="stack" style={{ maxWidth: 640 }}>
      <div>
        <Link to="/admin/users" className="text-sm">← Back to users</Link>
        <h1 style={{ margin: '8px 0 0' }}>{user.name}</h1>
      </div>

      <Card title="User details">
        <DetailRow label="Name"    value={user.name} />
        <DetailRow label="Email"   value={user.email} />
        <DetailRow label="Address" value={user.address} />
        <DetailRow
          label="Role"
          value={<span className={roleBadgeClass[user.role]}>{user.role}</span>}
        />
        {user.role === 'OWNER' && (
          <DetailRow
            label="Store rating"
            value={<StarRating value={Number(user.rating) || 0} />}
          />
        )}
      </Card>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 16, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
      <div className="muted text-sm">{label}</div>
      <div>{value}</div>
    </div>
  );
}