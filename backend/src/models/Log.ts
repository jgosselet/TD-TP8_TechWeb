import mongoose, { Schema, Types } from 'mongoose';

// Interface TypeScript pour le document Log
export interface ILog {
  _id: Types.ObjectId;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  user: string; // Nom de l'utilisateur qui a fait l'action
  heroName: string; // Nom du héros affecté
  timestamp: Date;
}

// Schéma Mongoose
const LogSchema: Schema = new Schema({
  action: { 
    type: String, 
    enum: ['CREATE', 'UPDATE', 'DELETE'], 
    required: true 
  },
  user: { type: String, required: true },
  heroName: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model<ILog>('Log', LogSchema);