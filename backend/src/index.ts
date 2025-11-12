import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import path from 'path';
import authRoutes from './routes/authRoutes';
import heroRoutes from './routes/heroRoutes';
import logRoutes from './routes/logRoutes';

// Charger les variables d'environnement
dotenv.config();

// Connexion à la base de données
connectDB();

const app: Express = express();

// Middlewares essentiels
app.use(cors()); // Autoriser les requêtes cross-origin 
app.use(express.json()); // Pour parser le JSON
app.use(express.urlencoded({ extended: false })); // Pour parser les formulaires


app.use('/uploads', express.static(path.join(__dirname, '../uploads')));



// --- Routes (à ajouter) ---
app.use('/api/auth', authRoutes);
app.use('/api/heroes', heroRoutes);
app.use('/api/logs', logRoutes);


// Route de test
app.get('/api', (req: Request, res: Response) => {
  res.send("API SuperHeroManager est en cours d'exécution...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});