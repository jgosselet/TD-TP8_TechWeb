import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext';
import authApi from '../api/authApi';


const pageContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '80vh', 
};

const formStyle: React.CSSProperties = {
  maxWidth: '400px',
  width: '100%',
  margin: '0 auto',
  padding: '2rem',
  border: '1px solid #ccc',
  borderRadius: '8px',
  backgroundColor: 'white',
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
};
// --- FIN STYLES ---

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'editor' | 'admin'>('editor');
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const handleSubmit = async (e: React.FormEvent) => {
    // ... (le code de la fonction ne change pas)
    e.preventDefault();
    setError(null);
    if (!username || !password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    try {
      const userData = await authApi.register({ username, password, role });
      login(userData);
      navigate('/'); 
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription.');
      console.error(err);
    }
  };

  return (
    <div style={pageContainerStyle}> {/* Utilise le conteneur */}
      <div style={formStyle}> {/* Utilise le style de formulaire */}
        <h2 style={{ textAlign: 'center' }}>Inscription</h2>
        <form onSubmit={handleSubmit}>
          {/* ... (le contenu du formulaire ne change pas) ... */}
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="username">Utilisateur:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '0.5rem', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="role">Rôle:</label>
            <select 
              id="role" 
              value={role} 
              onChange={(e) => setRole(e.target.value as 'editor' | 'admin')}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="editor">Éditeur</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          <button type="submit" style={{ width: '100%', padding: '0.7rem', background: '#28a745', color: 'white', border: 'none' }}>
            S'inscrire
          </button>
        </form>
         {/* --- LIEN VERS CONNEXION --- */}
         <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Déjà un compte ? <Link to="/login">Connectez-vous</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;