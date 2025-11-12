import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error('Erreur: MONGO_URI non définie dans le fichier .env');
      process.exit(1);
    }
    
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connecté: ${conn.connection.host}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Erreur de connexion à MongoDB: ${error.message}`);
    } else {
      console.error('Erreur de connexion inconnue à MongoDB');
    }
    process.exit(1);
  }
};

export default connectDB;