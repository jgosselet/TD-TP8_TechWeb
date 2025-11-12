import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ background: '#333', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.2rem' }}>
        SuperHeroManager
      </Link>
      {isAdmin && (
          <Link to="/admin" style={{ color: 'yellow', textDecoration: 'none' }}>
            Administration
          </Link>
        )}
      <div>
        {isAuthenticated && (
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            Déconnexion
          </button>
        )}
        
      </div>
    </nav>
  );
};

export default Navbar;