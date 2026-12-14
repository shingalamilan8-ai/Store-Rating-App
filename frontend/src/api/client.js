import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const client = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 401 → clear session & redirect
client.interceptors.response.use(
  (res) => res,
  (err) => {
    // Network error (server unreachable)
    if (!err.response) {
      window.dispatchEvent(new CustomEvent('api:network-error'));
      return Promise.reject(err);
    }

    if (err.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      const path = window.location.pathname;
      if (path !== '/login' && path !== '/signup') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export const getErrorMessage = (err) => {
  return (
    err?.response?.data?.errors?.[0]?.msg ||
    err?.response?.data?.message ||
    (err?.message === 'Network Error'
      ? 'Cannot reach server. Is the backend running?'
      : err?.message) ||
    'Something went wrong'
  );
};