import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import StarRating from '../../components/StarRating';
import { useFlash } from '../../hooks/useFlash';

export default function MyStore() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [flash] = useFlash();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get('/owner/me');
        setStores(data.stores || []);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="muted">Loading…</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="stack">
      <div>
        <h1 style={{ margin: '0 0 4px' }}>My Stores</h1>
        <div className="muted text-sm">
          {stores.length} {stores.length === 1 ? 'store' : 'stores'} under your account
        </div>
      </div>

      {flash && <div className="alert alert-success">{flash}</div>}

      {stores.length === 0 && (
        <Card>
          <p className="muted" style={{ margin: 0 }}>
            No store is assigned to your account yet. Please contact the platform administrator.
          </p>
        </Card>
      )}

      {stores.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 16,
          }}
        >
          {stores.map((s) => (
            <Card key={s.id}>
              <h2 style={{ fontSize: 17, margin: '0 0 12px' }}>{s.name}</h2>
              <div className="stack" style={{ gap: 8 }}>
                <Row label="Email"   value={s.email} />
                <Row label="Address" value={s.address} />
                <Row
                  label="Average rating"
                  value={<StarRating value={Number(s.rating) || 0} />}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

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
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '140px 1fr',
        gap: 12,
        padding: '6px 0',
        borderBottom: '1px solid var(--border)',
        fontSize: 14,
      }}
    >
      <div className="muted text-sm">{label}</div>
      <div>{value}</div>
    </div>
  );
}