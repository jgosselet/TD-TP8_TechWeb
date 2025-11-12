import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

// Fonction pour générer un token JWT
const generateToken = (id: string) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET non défini');
  }
  return jwt.sign({ id }, secret, {
    expiresIn: '30d', // Le token expirera dans 30 jours
  });
};


/**
 * @desc    Inscrire un nouvel utilisateur
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req: Request, res: Response) => {
  const { username, password, role } = req.body;

  // 1. Vérifications simples
  if (!username || !password || !role) {
    return res.status(400).json({ message: 'Veuillez remplir tous les champs' });
  }
  if (role !== 'admin' && role !== 'editor') {
     return res.status(400).json({ message: 'Rôle invalide' });
  }

  try {
    // 2. Vérifier si l'utilisateur existe déjà
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: 'Cet utilisateur existe déjà' });
    }

    // 3. Hacher le mot de passe
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 4. Créer l'utilisateur
    const user = await User.create({
      username,
      passwordHash,
      role,
    });

    // 5. Renvoyer les infos utilisateur et le token
    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        role: user.role,
        // 👇 CORRECTION ICI
        token: generateToken(user._id.toString()),
      });
    } else {
      return res.status(400).json({ message: 'Données utilisateur invalides' });
    }
  } catch (error) {
     console.error(error);
     return res.status(500).json({ message: 'Erreur serveur' });
  }
};


/**
 * @desc    Connecter un utilisateur
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    // 1. Trouver l'utilisateur
    const user = await User.findOne({ username });

    // 2. Vérifier l'utilisateur et le mot de passe
    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      // 3. Renvoyer les infos utilisateur et le token
      res.json({
        _id: user._id,
        username: user.username,
        role: user.role,
        token: generateToken(user._id.toString()),
      });
    } else {
      return res.status(401).json({ message: 'Email ou mot de passe invalide' });
    }
  } catch (error) {
     console.error(error);
     return res.status(500).json({ message: 'Erreur serveur' });
  }
};