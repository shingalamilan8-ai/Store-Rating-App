import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import StarRating from '../../components/StarRating';
import { useFlash } from '../../hooks/useFlash';

export default function MyStore() {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [flash] = useFlash();

  useEffect(() => {
    (async () => {
      try {
        // Backend now returns { stores: [...] } (Batch A change).
        // For this temporary file we just take the first store.
        const { data } = await client.get('/owner/me');
        setStore(data.stores?.[0] || null);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="muted">Loading…</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  if (!store) {
    return (
      <div className="stack" style={{ maxWidth: 640 }}>
        <h1 style={{ margin: 0 }}>My Store</h1>
        {flash && <div className="alert alert-success">{flash}</div>}
        <Card>
          <p className="muted" style={{ margin: 0 }}>
            No store is assigned to your account yet. Please contact the platform administrator.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="stack" style={{ maxWidth: 720 }}>
      <div>
        <h1 style={{ margin: '0 0 4px' }}>My Store</h1>
        <div className="muted text-sm">Overview of the store you manage</div>
      </div>

      {flash && <div className="alert alert-success">{flash}</div>}

      <Card>
        <h2 style={{ fontSize: 18, margin: '0 0 16px' }}>{store.name}</h2>
        <div className="stack" style={{ gap: 10 }}>
          <Row label="Email"   value={store.email} />
          <Row label="Address" value={store.address} />
          <Row
            label="Average rating"
            value={<StarRating value={Number(store.rating) || 0} />}
          />
        </div>
      </Card>

      <Card>
        <p className="muted text-sm" style={{ marginTop: 0 }}>
          Need to change your account password?
        </p>
        <Link to="/change-password" className="btn btn-secondary">Change password</Link>
      </Card>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 16, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
      <div className="muted text-sm">{label}</div>
      <div>{value}</div>
    </div>
  );
}