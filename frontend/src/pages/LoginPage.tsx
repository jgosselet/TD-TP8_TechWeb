import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import authApi from '../api/authApi';

const pageContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '80vh', // Prend la hauteur de l'écran (moins la navbar)
};

const formStyle: React.CSSProperties = {
  maxWidth: '400px',
  width: '100%',
  margin: '0 auto',
  padding: '2rem',
  border: '1px solid #ccc',
  borderRadius: '8px',
  backgroundColor: 'white', // Fond blanc pour le formulaire
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
};
// --- FIN STYLES ---

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const userData = await authApi.login({ username, password });
      login(userData);
      navigate('/');
    } catch (err: any) { 
      setError('Nom d\'utilisateur ou mot de passe incorrect.');
      console.error(err);
    }
  };

  return (
    // Utilise le nouveau style de conteneur
    <div style={pageContainerStyle}> 
      <div style={formStyle}> {/* Utilise le nouveau style de formulaire */}
        <h2 style={{ textAlign: 'center' }}>Connexion</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="username">Utilisateur:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password">Mot de passe:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', boxSizing: 'border-box' }}
            />
          </div>
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          <button type="submit" style={{ width: '100%', padding: '0.7rem', background: '#007bff', color: 'white', border: 'none' }}>
            Se connecter
          </button>
        </form>        
        {/* <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Pas de compte ? <Link to="/register">Inscrivez-vous</Link>
        </p> */}
      </div>
    </div>
  );
};

export default LoginPage;