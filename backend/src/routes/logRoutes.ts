import express from 'express';
import { getLogs } from '../controllers/logController';
import authMiddleware from '../middleware/authMiddleware';
import roleMiddleware from '../middleware/roleMiddleware'; // Notre nouveau middleware

const router = express.Router();

// Protégé par l'authentification ET le rôle admin
router.get(
  '/', 
  authMiddleware, 
  roleMiddleware(['admin']), // Seul l'admin peut voir les logs
  getLogs
);

export default router;