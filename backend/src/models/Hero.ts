import mongoose, { Schema, Types } from 'mongoose';

// Interface TypeScript pure (POJO)
export interface IHero {
  _id: Types.ObjectId;
  nom: string;
  alias: string;
  univers: 'Marvel' | 'DC' | 'Autre';
  pouvoirs: string[];
  description: string;
  image: string;
  origine: string;
  premiereApparition: string;

  // --- AJOUTER CES CHAMPS ---
  powerstats: object;
  appearance: object;
  biography: object;
  work: object;
  connections: object;
  // --- FIN AJOUT ---

  createdAt: Date;
  updatedAt: Date;
}

// Schéma Mongoose
const HeroSchema: Schema = new Schema({
  nom: { type: String, required: true },
  alias: { type: String, required: true },
  univers: { type: String, enum: ['Marvel', 'DC', 'Autre'], required: true },
  pouvoirs: { type: [String], required: true },
  description: { type: String, required: true },
  image: { type: String, required: false },
  origine: { type: String },
  premiereApparition: { type: String },

  powerstats: { type: Schema.Types.Mixed },
  appearance: { type: Schema.Types.Mixed },
  biography: { type: Schema.Types.Mixed },
  work: { type: Schema.Types.Mixed },
  connections: { type: Schema.Types.Mixed },
}, {
  timestamps: true 
});

export default mongoose.model<IHero>('Hero', HeroSchema);