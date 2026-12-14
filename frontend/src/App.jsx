import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/admin/Dashboard';
import Users from './pages/admin/Users';
import UserDetail from './pages/admin/UserDetail';
import Stores from './pages/admin/Stores';
import UserStores from './pages/users/Stores';
import MyStore from './pages/owner/MyStore';
import ChangePassword from './pages/ChangePassword';

// Where each role lands after login
const homeForRole = {
  ADMIN: '/admin/dashboard',
  USER: '/user/stores',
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
            <Route path="/admin/dashboard" element={
              <ProtectedRoute allowedRoles={['ADMIN']}><Dashboard /></ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute allowedRoles={['ADMIN']}><Users /></ProtectedRoute>
            } />
            <Route path="/admin/users/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN']}><UserDetail /></ProtectedRoute>
            } />
            {/* /admin/stores stays placeholder for now (step 14.14) */}
            <Route path="/admin/stores" element={
              <ProtectedRoute allowedRoles={['ADMIN']}><Stores /></ProtectedRoute>
            } />
            <Route path="/user/stores" element={
              <ProtectedRoute allowedRoles={['USER']}><UserStores /></ProtectedRoute>
            } />
            <Route path="/owner/store" element={
              <ProtectedRoute allowedRoles={['OWNER']}><MyStore /></ProtectedRoute>
            } />
            <Route path="/change-password" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'USER', 'OWNER']}><ChangePassword /></ProtectedRoute>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}