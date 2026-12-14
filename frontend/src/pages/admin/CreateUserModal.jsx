import { useState } from 'react';
import { client, getErrorMessage } from '../../api/client';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { useToast } from '../../context/ToastContext';

const PASSWORD_RULE = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

export default function CreateUserModal({ onClose, onCreated }) {
  const toast = useToast();
  const [form, setForm] = useState({
    name: '', email: '', address: '', password: '', role: 'USER',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!PASSWORD_RULE.test(form.password)) {
      return setError('Password must be 8–16 chars with 1 uppercase and 1 special character');
    }
    setSubmitting(true);
    try {
      await client.post('/admin/users', form);
      toast.success('User created');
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
          <h2 style={{ margin: 0, fontSize: 18 }}>Add user</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>✕</Button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <Input label="Name"    value={form.name}    onChange={setField('name')}    required />
          <Input label="Email"   type="email" value={form.email}   onChange={setField('email')}   required />
          <Input label="Address" value={form.address} onChange={setField('address')} required />
          <Input label="Password" type="password" value={form.password} onChange={setField('password')} required
                 placeholder="8–16 chars, 1 uppercase, 1 special" />
          <Select label="Role" value={form.role} onChange={setField('role')}>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
            <option value="OWNER">Store Owner</option>
          </Select>

          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Creating…' : 'Create user'}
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