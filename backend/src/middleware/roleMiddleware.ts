import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware'; // Notre requête authentifiée

/**
 * Middleware pour vérifier les rôles utilisateurs.
 * @param allowedRoles Array de rôles autorisés (ex: ['admin', 'editor'])
 */
const roleMiddleware = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Non autorisé' });
    }

    const { role } = req.user;

    if (allowedRoles.includes(role)) {
      next(); // L'utilisateur a le bon rôle
    } else {
      res.status(403).json({ message: 'Accès refusé: Rôle insuffisant' });
    }
  };
};

export default roleMiddleware;