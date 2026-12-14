import { useEffect, useState } from 'react';
import { client, getErrorMessage } from '../../api/client';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';

export default function CreateStoreModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Load all owners to populate the dropdown
  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get('/admin/users', { params: { role: 'OWNER' } });
        setOwners(data);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        address: form.address,
      };
      if (form.owner_id) payload.owner_id = Number(form.owner_id);
      await client.post('/admin/stores', payload);
      onCreated();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={backdrop}>
      <div style={modal}>
        <div className="row-between" style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Add store</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>✕</Button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <Input label="Store name" value={form.name} onChange={setField('name')} required />
          <Input label="Email" type="email" value={form.email} onChange={setField('email')} required />
          <Input label="Address" value={form.address} onChange={setField('address')} required />
          <Select label="Assign owner (optional)" value={form.owner_id} onChange={setField('owner_id')}>
            <option value="">— No owner yet —</option>
            {owners.map((o) => (
              <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
            ))}
          </Select>

          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Creating…' : 'Create store'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

const backdrop = {
  position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.45)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  zIndex: 50, padding: 16,
};
const modal = {
  background: 'var(--surface)', borderRadius: 'var(--radius)',
  padding: 24, width: '100%', maxWidth: 460,
  boxShadow: 'var(--shadow-md)', maxHeight: '90vh', overflowY: 'auto',
};