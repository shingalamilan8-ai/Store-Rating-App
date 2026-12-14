import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { client, getErrorMessage } from '../api/client';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const homeForRole = {
  ADMIN: '/admin/dashboard',
  USER:  '/user/stores',
  OWNER: '/owner/store',
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailError =
    touched.email && email && !/^\S+@\S+\.\S+$/.test(email)
      ? 'Enter a valid email'
      : '';
  const passwordError =
    touched.password && password && password.length < 8
      ? 'Password must be at least 8 characters'
      : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (emailError || passwordError || !email || !password) {
      setTouched({ email: true, password: true });
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await client.post('/auth/login', { email, password });
      login(data.user, data.token);
      navigate(homeForRole[data.user.role] || '/', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 40 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <Card>
          <h1 style={{ fontSize: 22, margin: '0 0 6px' }}>Welcome back</h1>
          <p className="muted text-sm" style={{ marginTop: 0, marginBottom: 20 }}>
            Sign in to continue to StoreRating
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              error={emailError}
              required
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              error={passwordError}
              required
            />
            <Button type="submit" variant="primary" disabled={submitting} style={{ width: '100%', marginTop: 4 }}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <p className="text-sm muted" style={{ textAlign: 'center', marginTop: 20, marginBottom: 0 }}>
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}