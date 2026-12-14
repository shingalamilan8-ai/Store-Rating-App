import { useState } from 'react';
import { client, getErrorMessage } from '../api/client';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const PASSWORD_RULE = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

export default function ChangePassword() {
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.next !== form.confirm) {
      return setError('New passwords do not match');
    }
    if (!PASSWORD_RULE.test(form.next)) {
      return setError('New password must be 8–16 chars with 1 uppercase and 1 special char');
    }

    setSubmitting(true);
    try {
      await client.put('/auth/password', {
        currentPassword: form.current,
        newPassword: form.next,
      });
      setSuccess('Password updated successfully.');
      setForm({ current: '', next: '', confirm: '' });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <h1 style={{ marginTop: 0 }}>Change Password</h1>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <Card>
          <form onSubmit={handleSubmit}>
            <Input
              label="Current password"
              type="password"
              autoComplete="current-password"
              value={form.current}
              onChange={setField('current')}
              required
            />
            <Input
              label="New password"
              type="password"
              autoComplete="new-password"
              value={form.next}
              onChange={setField('next')}
              placeholder="8–16 chars, 1 uppercase, 1 special"
              required
            />
            <Input
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={setField('confirm')}
              required
            />
            <Button type="submit" variant="primary" disabled={submitting} style={{ width: '100%', marginTop: 4 }}>
              {submitting ? 'Updating…' : 'Update password'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}