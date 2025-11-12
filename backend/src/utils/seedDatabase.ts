import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import Hero from '../models/Hero'; 
import connectDB from '../config/db';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const mapUnivers = (publisher: string | null): 'Marvel' | 'DC' | 'Autre' => {
  if (publisher === 'Marvel Comics') return 'Marvel';
  if (publisher === 'DC Comics') return 'DC';
  return 'Autre';
};

const importData = async () => {
  try {
    await connectDB();
    await Hero.deleteMany();
    console.log('Données des héros existants supprimées...');

    const jsonPath = path.resolve(__dirname, '../../SuperHerosComplet.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf-8');
    const rawData = JSON.parse(jsonData);
    const rawHeroes = rawData.superheros; 

    const heroesToInsert = rawHeroes.map((rawHero: any) => {
      
      const pouvoirs = rawHero.powerstats ? Object.keys(rawHero.powerstats) : ['Inconnu'];
      const oldImagePath: string | null = rawHero.images.lg || rawHero.images.md;
      const filename = oldImagePath ? oldImagePath.split('/').pop() : 'placeholder.png';
      const newImagePath = `/uploads/${filename}`;
      
      return {
        // Champs simplifiés pour le filtre/recherche
        nom: rawHero.name || 'Nom inconnu',
        alias: rawHero.biography.fullName || (rawHero.biography.aliases && rawHero.biography.aliases[0]) || 'Alias inconnu',
        univers: mapUnivers(rawHero.biography.publisher),
        pouvoirs: pouvoirs,
        description: rawHero.work.occupation || 'Aucune description.',
        image: newImagePath,
        origine: rawHero.biography.placeOfBirth || 'Origine inconnue',
        premiereApparition: rawHero.biography.firstAppearance || 'Inconnue',

        // Ajout des objets complexes
        powerstats: rawHero.powerstats,
        appearance: rawHero.appearance,
        biography: rawHero.biography,
        work: rawHero.work,
        connections: rawHero.connections,
      };
    });

    await Hero.insertMany(heroesToInsert);

    console.log('✅ Données riches importées avec succès !');
    process.exit(0); 
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Erreur pendant l'importation: ${error.message}`);
    } else {
      console.error("Erreur inconnue pendant l'importation");
    }
    process.exit(1); 
  }
};

// ... (destroyData et l'appel ne changent pas)
const destroyData = async () => { /* ... */ }
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}