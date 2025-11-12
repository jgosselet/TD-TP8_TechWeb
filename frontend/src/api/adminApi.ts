import axios from 'axios';

const API_URL = '/api/logs';

// Interface pour le Log (correspond au backend)
export interface Log {
  _id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  user: string;
  heroName: string;
  timestamp: string; // Arrive en string
}

/**
 * Crée la configuration des en-têtes (headers) avec le token JWT.
 */
const getConfig = () => {
  const userStr = localStorage.getItem('user');
  let token = null;

  if (userStr) {
    const user = JSON.parse(userStr);
    token = user.token;
  }

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

/**
 * Récupérer tous les logs (nécessite un token Admin)
 */
const getLogs = async (): Promise<Log[]> => {
  const config = getConfig();
  const response = await axios.get(API_URL, config);
  return response.data;
};

const adminApi = {
  getLogs,
};

export default adminApi;