import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { client, getErrorMessage } from '../api/client';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const PASSWORD_RULE = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
    confirm: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation (backend validates too — this just gives faster feedback)
    if (form.password !== form.confirm) {
      return setError('Passwords do not match');
    }
    if (!PASSWORD_RULE.test(form.password)) {
      return setError(
        'Password must be 8–16 characters, include one uppercase letter and one special character'
      );
    }

    setSubmitting(true);
    try {
      // 1) Create account (role is always USER per PDF)
      await client.post('/auth/signup', {
        name: form.name,
        email: form.email,
        address: form.address,
        password: form.password,
      });

      // 2) Auto-login with the same credentials
      const { data } = await client.post('/auth/login', {
        email: form.email,
        password: form.password,
      });
      login(data.user, data.token);

      // 3) New signups are always Normal Users
      navigate('/user/stores', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 40 }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <Card>
          <h1 style={{ fontSize: 22, margin: '0 0 6px' }}>Create your account</h1>
          <p className="muted text-sm" style={{ marginTop: 0, marginBottom: 20 }}>
            Sign up to rate stores on StoreRating
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <Input
              label="Full name"
              value={form.name}
              onChange={setField('name')}
              placeholder="Jane Doe"
              required
            />
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={setField('email')}
              placeholder="you@example.com"
              required
            />
            <Input
              label="Address"
              value={form.address}
              onChange={setField('address')}
              placeholder="123 Main Street, City"
              required
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={setField('password')}
              placeholder="8–16 chars, 1 uppercase, 1 special"
              required
            />
            <Input
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={setField('confirm')}
              placeholder="Re-enter your password"
              required
            />

            <Button
              type="submit"
              variant="primary"
              disabled={submitting}
              style={{ width: '100%', marginTop: 4 }}
            >
              {submitting ? 'Creating account…' : 'Create account'}
            </Button>
          </form>

          <p className="text-sm muted" style={{ textAlign: 'center', marginTop: 20, marginBottom: 0 }}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}