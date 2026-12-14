import { useEffect, useState } from 'react';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import StarRating from '../../components/StarRating';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import CreateStoreModal from './CreateStoreModal';

export default function Stores() {
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const fetchStores = async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      );
      const { data } = await client.get('/admin/stores', { params });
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

  return (
    <div className="stack">
      <div className="row-between">
        <h1 style={{ margin: 0 }}>Stores</h1>
        <Button variant="primary" onClick={() => setShowCreate(true)}>+ Add store</Button>
      </div>

      <Card title="Filters">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <Input label="Name"    placeholder="Search store name" value={filters.name}    onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
          <Input label="Email"   placeholder="Search email"      value={filters.email}   onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
          <Input label="Address" placeholder="Search address"    value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        </div>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 4 }}>
          <Button variant="ghost" onClick={() => setFilters({ name: '', email: '', address: '' })}>
            Clear filters
          </Button>
        </div>
      </Card>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <Card><div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Skeleton /><Skeleton /><Skeleton />
        </div></Card>
      ) : stores.length === 0 ? (
        <Card>
          <EmptyState
            icon="🏬"
            title="No stores yet"
            description="Add your first store to get started."
            action={<Button variant="primary" onClick={() => setShowCreate(true)}>+ Add store</Button>}
          />
        </Card>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Address</th><th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.address}</td>
                  <td><StarRating value={Number(s.rating) || 0} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showCreate && (
        <CreateStoreModal
          onClose={() => setShowCreate(false)}
          onCreated={() => { setShowCreate(false); fetchStores(); }}
        />
      )}
    </div>
  );
}