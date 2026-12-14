import { useEffect, useState } from 'react';
import { client, getErrorMessage } from '../../api/client';
import Input from '../../components/Input';
import Button from '../../components/Button';
import SearchableSelect from '../../components/SearchableSelect';

export default function CreateStoreModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loadingOwners, setLoadingOwners] = useState(true);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Load all OWNER users for the dropdown
  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get('/admin/users', { params: { role: 'OWNER' } });
        setOwners(
          data.map((o) => ({
            value: o.id,
            label: `${o.name} (${o.email})`,
          }))
        );
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoadingOwners(false);
      }
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.owner_id) {
      return setError('Please select an owner for this store');
    }

    setSubmitting(true);
    try {
      await client.post('/admin/stores', {
        name: form.name,
        email: form.email,
        address: form.address,
        owner_id: Number(form.owner_id),
      });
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

          {loadingOwners ? (
            <div className="field">
              <label className="field-label">Owner *</label>
              <div className="field-input muted">Loading owners…</div>
            </div>
          ) : (
            <SearchableSelect
              label="Owner *"
              placeholder="Search and select an owner…"
              options={owners}
              value={form.owner_id}
              onChange={(v) => setForm({ ...form, owner_id: v })}
            />
          )}

          {owners.length === 0 && !loadingOwners && (
            <div className="alert alert-error">
              No Store Owner users exist yet. Create one first from the Users page.
            </div>
          )}

          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
            <Button
              type="submit"
              variant="primary"
              disabled={submitting || owners.length === 0}
            >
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