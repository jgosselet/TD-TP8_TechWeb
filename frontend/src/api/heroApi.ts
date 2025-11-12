import axios from 'axios';
import type { Hero } from '../types/Hero'; 

const API_URL = '/api/heroes';

type HttpHeaders = {
  [key: string]: string;
};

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


  const headers: HttpHeaders = {};

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return { headers };
};

/**
 * Récupérer tous les héros (avec filtres optionnels)
 */
const getAllHeroes = async (filter?: { univers?: string; search?: string }): Promise<Hero[]> => {
  const response = await axios.get(API_URL, { params: filter });
  return response.data;
};

/**
 * Récupérer un héros par ID
 */
const getHeroById = async (id: string): Promise<Hero> => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

/**
 * Créer un héros (utilise FormData pour l'image)
 */
const createHero = async (heroData: FormData): Promise<Hero> => {
  const config = getConfig();

  // <-- CORRECTION 2 (Partie C): Cette ligne est maintenant valide
  config.headers['Content-Type'] = 'multipart/form-data';
  
  const response = await axios.post(API_URL, heroData, config);
  return response.data;
};

/**
 * Mettre à jour un héros (utilise FormData pour l'image)
 */
const updateHero = async (id: string, heroData: FormData): Promise<Hero> => {
  const config = getConfig();
  
  // <-- CORRECTION 2 (Partie D): Cette ligne est maintenant valide
  config.headers['Content-Type'] = 'multipart/form-data';

  const response = await axios.put(`${API_URL}/${id}`, heroData, config);
  return response.data;
};

/**
 * Supprimer un héros
 */
const deleteHero = async (id: string): Promise<{ message: string }> => {
  const config = getConfig();
  const response = await axios.delete(`${API_URL}/${id}`, config);
  return response.data;
};


const heroApi = {
  getAllHeroes,
  getHeroById,
  createHero,
  updateHero,
  deleteHero,
};

export default heroApi;