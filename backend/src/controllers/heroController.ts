import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware'; // Notre type de requête
import Hero from '../models/Hero';
import fs from 'fs'; // Pour supprimer les images
import path from 'path';
import { createLog } from './logController';

/**
 * @desc    Récupérer tous les héros (avec filtres/recherche)
 * @route   GET /api/heroes
 * @access  Public
 */
export const getAllHeroes = async (req: AuthRequest, res: Response) => {
  try {
    const { univers, search } = req.query;

    let query: any = {};

    if (univers && ['Marvel', 'DC', 'Autre'].includes(univers as string)) {
      query.univers = univers;
    }

    if (search) {
      const searchRegex = new RegExp(search as string, 'i'); // 'i' = insensible à la casse
      query.$or = [
        { nom: searchRegex },
        { alias: searchRegex }
      ];
    }

    const heroes = await Hero.find(query).sort({ createdAt: -1 }); // Tri par date d'ajout
    res.json(heroes);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Récupérer un héros par ID
 * @route   GET /api/heroes/:id
 * @access  Public
 */
export const getHeroById = async (req: AuthRequest, res: Response) => {
  try {
    const hero = await Hero.findById(req.params.id);
    if (hero) {
      res.json(hero);
    } else {
      res.status(404).json({ message: 'Héros non trouvé' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Créer un nouveau héros
 * @route   POST /api/heroes
 * @access  Privé (Admin/Editor)
 */
export const createHero = async (req: AuthRequest, res: Response) => {
  try {
    const { nom, alias, univers, pouvoirs, description, origine, premiereApparition } = req.body;

    // Vérifier si une image a été uploadée
    if (!req.file) {
      return res.status(400).json({ message: 'Aucune image uploadée' });
    }

    // Convertir les pouvoirs (qui arrivent en JSON string)
    const pouvoirsArray = JSON.parse(pouvoirs);

    const newHero = new Hero({
      nom,
      alias,
      univers,
      pouvoirs: pouvoirsArray,
      description,
      origine,
      premiereApparition,
      image: `/uploads/${req.file.filename}` // Chemin de l'image stockée
    });

    const createdHero = await newHero.save();
    if(req.user) {
      await createLog(req.user.username, 'CREATE', createdHero.nom);
    }
    res.status(201).json(createdHero);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de la création' });
  }
};

/**
 * @desc    Mettre à jour un héros
 * @route   PUT /api/heroes/:id
 * @access  Privé (Admin/Editor)
 */
export const updateHero = async (req: AuthRequest, res: Response) => {
  try {
    const { nom, alias, univers, pouvoirs, description, origine, premiereApparition } = req.body;
    const hero = await Hero.findById(req.params.id);

    if (!hero) {
      return res.status(404).json({ message: 'Héros non trouvé' });
    }

    // Gestion de la mise à jour de l'image
    let imagePath = hero.image; // Garde l'ancienne image par défaut
    if (req.file) {
      // Si une nouvelle image est fournie, supprimer l'ancienne
      if (hero.image && hero.image !== '/uploads/placeholder.png') {
        const oldImagePath = path.join(__dirname, '../../', hero.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      imagePath = `/uploads/${req.file.filename}`; // Chemin de la nouvelle image
    }

    // Mise à jour des champs
    hero.nom = nom || hero.nom;
    hero.alias = alias || hero.alias;
    hero.univers = univers || hero.univers;
    hero.description = description || hero.description;
    hero.origine = origine || hero.origine;
    hero.premiereApparition = premiereApparition || hero.premiereApparition;
    hero.image = imagePath;
    
    // Le champ 'pouvoirs' arrive en JSON string s'il est modifié
    if (pouvoirs) {
       hero.pouvoirs = JSON.parse(pouvoirs);
    }
    
    const updatedHero = await hero.save();
    if(req.user) {
      await createLog(req.user.username, 'UPDATE', updatedHero.nom);
    }
    res.json(updatedHero);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de la mise à jour' });
  }
};

/**
 * @desc    Supprimer un héros
 * @route   DELETE /api/heroes/:id
 * @access  Privé (Admin)
 */
export const deleteHero = async (req: AuthRequest, res: Response) => {
  try {
    const hero = await Hero.findById(req.params.id);

    if (!hero) {
      return res.status(404).json({ message: 'Héros non trouvé' });
    }

    // Supprimer l'image associée (sauf si c'est le placeholder)
    if (hero.image && hero.image !== '/uploads/placeholder.png') {
      const imagePath = path.join(__dirname, '../../', hero.image);
       if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
       }
    }

    await hero.deleteOne(); // Utilise deleteOne() au lieu de remove()
    if(req.user) {
      // On utilise 'hero.nom' car l'objet existe encore en mémoire
      await createLog(req.user.username, 'DELETE', hero.nom); 
    }
    res.json({ message: 'Héros supprimé' });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};