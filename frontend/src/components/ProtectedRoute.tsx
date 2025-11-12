import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
  // Récupérer 'loading' et 'isAuthenticated'
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    // Si l'authentification est en cours de vérification, ne rien afficher (ou un spinner)
    return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Vérification de l'authentification...</div>;
  }

  if (!isAuthenticated) {
    // Si le chargement est terminé ET qu'on n'est pas authentifié, rediriger
    return <Navigate to="/login" replace />;
  }

  // Si le chargement est terminé ET qu'on est authentifié, afficher la page
  return <Outlet />;
};

export default ProtectedRoute;