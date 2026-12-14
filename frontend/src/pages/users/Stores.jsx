import { useEffect, useState } from 'react';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useFlash } from '../../hooks/useFlash';

export default function Stores() {
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [flash] = useFlash();

  const fetchStores = async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      );
      const { data } = await client.get('/user/stores', { params });
      setStores(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(fetchStores, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleRate = async (storeId, value) => {
    setError('');
    setSuccess('');
    try {
      await client.post(`/user/ratings/${storeId}`, { rating: value });
      setSuccess('Rating saved!');
      await fetchStores();   // refresh overall + own rating
      setTimeout(() => setSuccess(''), 2000);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="stack">
      <h1 style={{ margin: 0 }}>Stores</h1>

      {flash && <div className="alert alert-success">{flash}</div>}

      <Card title="Search">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <Input
            label="Store name"
            placeholder="Search by name"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
          />
          <Input
            label="Address"
            placeholder="Search by address"
            value={filters.address}
            onChange={(e) => setFilters({ ...filters, address: e.target.value })}
          />
        </div>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 4 }}>
          <Button variant="ghost" onClick={() => setFilters({ name: '', address: '' })}>
            Clear search
          </Button>
        </div>
      </Card>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {loading && <div className="muted">Loading stores…</div>}
      {!loading && stores.length === 0 && (
        <Card><span className="muted">No stores match your search.</span></Card>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {stores.map((s) => (
          <StoreCard key={s.id} store={s} onRate={handleRate} />
        ))}
      </div>
    </div>
  );
}

function StoreCard({ store, onRate }) {
  const own = store.userRating;   // null or 1..5
  const [hovered, setHovered] = useState(0);

  return (
    <Card>
      <div style={{ marginBottom: 8 }}>
        <h2 style={{ fontSize: 17, margin: '0 0 4px' }}>{store.name}</h2>
        <div className="muted text-sm">{store.address}</div>
      </div>

      <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: 12 }}>
        <div className="text-sm">
          Overall: <span className="stars">★</span>{' '}
          <strong>{store.overallRating.toFixed(1)}</strong>
        </div>
        <div className="text-sm">
          Your rating:{' '}
          {own ? <strong>{own} / 5</strong> : <span className="muted">Not rated yet</span>}
        </div>
      </div>

      <div className="text-sm muted" style={{ marginBottom: 6 }}>
        {own ? 'Modify your rating:' : 'Submit a rating:'}
      </div>
      <div
        className="row"
        onMouseLeave={() => setHovered(0)}
        style={{ gap: 4, fontSize: 24 }}
      >
        {[1, 2, 3, 4, 5].map((n) => {
          const active = (hovered || own || 0) >= n;
          return (
            <button
              key={n}
              type="button"
              onMouseEnter={() => setHovered(n)}
              onClick={() => onRate(store.id, n)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontSize: 24,
                lineHeight: 1,
                color: active ? 'var(--warning)' : 'var(--border-strong)',
              }}
              aria-label={`Rate ${n} stars`}
            >
              ★
            </button>
          );
        })}
      </div>
    </Card>
  );
}