import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
// Renommer le ProtectedRoute de base
import ProtectedRoute from './components/ProtectedRoute'; 
import Navbar from './components/Navbar';
import AddHero from './pages/AddHero';
import EditHero from './pages/EditHero';
import HeroDetails from './pages/HeroDetails';
import AdminPage from './pages/AdminPage';
import RegisterPage from './pages/RegisterPage';

// --- Nouveau composant pour les routes Admin ---
const AdminRoute = () => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  if (loading) {
    // Attendre la fin de la vérification
    return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Vérification de l'authentification...</div>;
  }
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />; // Redirige si pas admin
  return <Outlet />;
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/login" element={<LoginPage />} />

        {/* Routes protégées (Éditeur et Admin) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddHero />} />
          <Route path="/edit/:id" element={<EditHero />} />
          <Route path="/hero/:id" element={<HeroDetails />} />
        </Route>
        
        {/* --- Route protégée (Admin seulement) --- */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<h2>Page non trouvée</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;