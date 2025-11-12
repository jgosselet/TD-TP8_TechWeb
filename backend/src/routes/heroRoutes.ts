import express from 'express';
import {
  getAllHeroes,
  getHeroById,
  createHero,
  updateHero,
  deleteHero
} from '../controllers/heroController';
import authMiddleware from '../middleware/authMiddleware';
import upload from '../middleware/uploadMiddleware';
import roleMiddleware from '../middleware/roleMiddleware';

// (Optionnel - à créer si vous faites les rôles)
// import roleMiddleware from '../middleware/roleMiddleware'; 

const router = express.Router();

// Routes publiques
router.get('/', getAllHeroes);
router.get('/:id', getHeroById);

// Routes privées
// Nous utilisons 'upload.single('image')' pour gérer l'upload.
// 'image' doit correspondre au nom du champ 'name' dans le formulaire frontend.
router.post(
  '/', 
  authMiddleware, 
  roleMiddleware(['admin', 'editor']),
  upload.single('image'), 
  createHero
);

router.put(
  '/:id', 
  authMiddleware, 
  roleMiddleware(['admin', 'editor']),
  upload.single('image'), 
  updateHero
);

router.delete(
  '/:id', 
  authMiddleware, 
  roleMiddleware(['admin']), 
  deleteHero
);

export default router;