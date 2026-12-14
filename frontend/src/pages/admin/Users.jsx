import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { client, getErrorMessage } from '../../api/client';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import CreateUserModal from './CreateUserModal';

const roleBadgeClass = {
  ADMIN: 'badge badge-admin',
  USER:  'badge badge-user',
  OWNER: 'badge badge-owner',
};

export default function Users() {
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [sort, setSort] = useState({ key: 'id', dir: 'desc' });

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
      const { data } = await client.get('/admin/users', { params });
      setUsers(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(fetchUsers, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const sorted = useMemo(() => {
    const arr = [...users];
    arr.sort((a, b) => {
      const av = String(a[sort.key] || '').toLowerCase();
      const bv = String(b[sort.key] || '').toLowerCase();
      if (av < bv) return sort.dir === 'asc' ? -1 : 1;
      if (av > bv) return sort.dir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [users, sort]);

  const toggleSort = (key) => {
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));
  };

  const SortHeader = ({ k, children }) => (
    <th onClick={() => toggleSort(k)} style={{ cursor: 'pointer', userSelect: 'none' }}>
      {children} {sort.key === k ? (sort.dir === 'asc' ? '▲' : '▼') : ''}
    </th>
  );

  return (
    <div className="stack">
      <div className="row-between">
        <h1 style={{ margin: 0 }}>Users</h1>
        <Button variant="primary" onClick={() => setShowCreate(true)}>+ Add user</Button>
      </div>

      <Card title="Filters">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <Input label="Name"    placeholder="Search name"    value={filters.name}    onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
          <Input label="Email"   placeholder="Search email"   value={filters.email}   onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
          <Input label="Address" placeholder="Search address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
          <Select label="Role" value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
            <option value="">All roles</option>
            <option value="ADMIN">Admin</option>
            <option value="USER">User</option>
            <option value="OWNER">Store Owner</option>
          </Select>
        </div>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 4 }}>
          <Button variant="ghost" onClick={() => setFilters({ name: '', email: '', address: '', role: '' })}>Clear filters</Button>
        </div>
      </Card>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <Card><div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}><Skeleton /><Skeleton /><Skeleton /><Skeleton /></div></Card>
      ) : sorted.length === 0 ? (
        <Card><EmptyState icon="🔍" title="No users found" description="Try changing your filters." action={<Button variant="secondary" onClick={() => setFilters({ name: '', email: '', address: '', role: '' })}>Clear filters</Button>} /></Card>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <SortHeader k="name">Name</SortHeader>
                <SortHeader k="email">Email</SortHeader>
                <SortHeader k="address">Address</SortHeader>
                <SortHeader k="role">Role</SortHeader>
                <th style={{ width: 100 }}></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((u) => (
                <tr key={u.id}>
                  <td data-label="Name">{u.name}</td>
                  <td data-label="Email">{u.email}</td>
                  <td data-label="Address">{u.address}</td>
                  <td data-label="Role"><span className={roleBadgeClass[u.role]}>{u.role}</span></td>
                  <td data-label=""><Link to={`/admin/users/${u.id}`} className="btn btn-ghost btn-sm">View →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showCreate && <CreateUserModal onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); fetchUsers(); }} />}
    </div>
  );
}