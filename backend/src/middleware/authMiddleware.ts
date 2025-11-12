import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

// Étend l'objet Request d'Express pour y inclure notre propriété 'user'
export interface AuthRequest extends Request {
  user?: IUser;
}

const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return res.status(500).json({ message: 'Erreur serveur: Clé secrète JWT non configurée' });
  }

  // Le token est-il envoyé dans l'en-tête "Authorization" ?
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 1. Récupérer le token (format: "Bearer <token>")
      token = req.headers.authorization.split(' ')[1];

      // 2. Vérifier le token
      const decoded = jwt.verify(token, secret) as { id: string };

      // 3. Récupérer l'utilisateur depuis la BDD (sans son mot de passe)
      // et l'attacher à l'objet 'req' pour y accéder dans les contrôleurs
      req.user = await User.findById(decoded.id).select('-passwordHash');

      if (!req.user) {
         return res.status(401).json({ message: 'Non autorisé, utilisateur non trouvé' });
      }

      next(); // Passe à la prochaine étape (le contrôleur)
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Non autorisé, token invalide' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Non autorisé, pas de token fourni' });
  }
};

export default authMiddleware;