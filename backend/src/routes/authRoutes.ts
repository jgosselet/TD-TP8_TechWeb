import express from 'express';
import { registerUser, loginUser } from '../controllers/authController';

const router = express.Router();

// Route pour l'inscription
router.post('/register', registerUser);

// Route pour la connexion
router.post('/login', loginUser);

export default router;