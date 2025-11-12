import { Request, Response } from 'express';
import Log from '../models/Log';

/**
 * @desc    Fonction utilitaire pour créer un log
 * @access  Interne (appelée par d'autres contrôleurs)
 */
export const createLog = async (
  user: string, 
  action: 'CREATE' | 'UPDATE' | 'DELETE', 
  heroName: string
) => {
  try {
    await Log.create({ user, action, heroName });
  } catch (error) {
    // Si le logging échoue, on l'affiche en console
    // mais on ne bloque pas l'action principale de l'utilisateur.
    console.error('Erreur lors de la création du log:', error);
  }
};

/**
 * @desc    Récupérer tous les logs (pour l'admin)
 * @route   GET /api/logs
 * @access  Privé (Admin)
 */
export const getLogs = async (req: Request, res: Response) => {
  try {
    // Trie par date la plus récente
    const logs = await Log.find({}).sort({ timestamp: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};