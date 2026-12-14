import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

// Where each role lands after login
const homeForRole = {
  ADMIN: '/admin/dashboard',
  USER:  '/user/stores',
  OWNER: '/owner/store',
};

function HomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ padding: 40 }}>Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={homeForRole[user.role] || '/login'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/login" element={<Login />} />
            {/* placeholder routes so nav doesn't crash — real pages come next */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin/dashboard" element={<div>Admin dashboard — step 14.12</div>} />
            <Route path="/admin/users" element={<div>Admin users — step 14.13</div>} />
            <Route path="/admin/stores" element={<div>Admin stores — step 14.14</div>} />
            <Route path="/user/stores" element={<div>User stores — step 14.15</div>} />
            <Route path="/owner/store" element={<div>Owner store — step 14.16</div>} />
            <Route path="/change-password" element={<div>Change password — step 14.17</div>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}