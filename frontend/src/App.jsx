import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import RoadmapPage from './pages/RoadmapPage';
import SkillDetailPage from './pages/SkillDetailPage';
import ProgressPage from './pages/ProgressPage';
import ResourcesPage from './pages/ResourcesPage';
import CareerSelectPage from './pages/CareerSelectPage';
import AppLayout from './components/layout/AppLayout';
import LoadingScreen from './components/ui/LoadingScreen';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? <Navigate to="/dashboard" replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
    <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

    <Route path="/app" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<Navigate to="/dashboard" replace />} />
    </Route>

    <Route path="/dashboard" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<DashboardPage />} />
    </Route>
    <Route path="/career" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<CareerSelectPage />} />
    </Route>
    <Route path="/roadmap" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<RoadmapPage />} />
      <Route path=":id" element={<RoadmapPage />} />
    </Route>
    <Route path="/skills/:id" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<SkillDetailPage />} />
    </Route>
    <Route path="/progress" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<ProgressPage />} />
    </Route>
    <Route path="/resources" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
      <Route index element={<ResourcesPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
