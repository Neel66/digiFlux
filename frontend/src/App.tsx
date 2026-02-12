import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Login from './components/Auth/login';
import Register from './components/Auth/register';
import NotFound from './components/pages/NotFound';
import AdminDashboard from './components/Admin/Dashboard/adminDashboard';
import UserDashboard from './components/User/userDashboard';
import { getRoleFromToken } from './utils/jwt';
import {ADMIN_ROLE, USER_ROLE} from './constants/roles';

function AppContent() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
    } else {
      const role = getRoleFromToken(token);
      if (role === USER_ROLE) {
        navigate('/user-dashboard');
      } else if (role === ADMIN_ROLE) {
        navigate('/admin-dashboard');
      }
    }
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/sign-in" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/user-dashboard" element={<UserDashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App
