import axios from 'axios';

// L'URL de base est gérée par le proxy Vite 
const API_URL = '/api/auth';

// Interface pour la réponse utilisateur
interface AuthResponse {
  _id: string;
  username: string;
  role: 'admin' | 'editor';
  token: string;
}

/**
 * Inscrire un nouvel utilisateur
 */
const register = async (userData: any) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

/**
 * Connecter un utilisateur
 */
const login = async (userData: any): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/login`, userData);
  if (response.data) {
    // Stocke l'utilisateur (avec le token) dans le localStorage
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

/**
 * Déconnexion
 */
const logout = () => {
  localStorage.removeItem('user');
};

const authApi = {
  register,
  login,
  logout,
};

export default authApi;