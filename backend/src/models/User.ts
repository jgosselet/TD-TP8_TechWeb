import mongoose, { Schema, Types } from 'mongoose'; // Ne plus importer 'Document'

// Interface TypeScript pure (POJO) décrivant la donnée
export interface IUser {
  _id: Types.ObjectId; // On définit explicitement le type de _id
  username: string;
  passwordHash: string;
  role: 'admin' | 'editor';
  createdAt: Date; // Ajouté par timestamps (défini dans le schéma)
}

// Schéma Mongoose
const UserSchema: Schema = new Schema({
  username: { type: String, required: true, unique: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'editor'], required: true }
}, {
  timestamps: { createdAt: 'createdAt' } // Correspond à l'interface
});

// En typant le modèle, Mongoose ajoutera les méthodes de Document (.save(), etc.)
// aux objets retournés par les requêtes.
export default mongoose.model<IUser>('User', UserSchema);