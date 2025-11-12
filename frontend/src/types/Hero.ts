// Interface TypeScript pure (POJO)
export interface Hero {
  _id: string;
  nom: string;
  alias: string;
  univers: 'Marvel' | 'DC' | 'Autre';
  pouvoirs: string[];
  description: string;
  image: string;
  origine: string;
  premiereApparition: string;

  // --- AJOUTER CES TYPES ---
  // (Nous ne définissons que les champs que nous voulons utiliser)
  powerstats: {
    intelligence: number;
    strength: number;
    speed: number;
    durability: number;
    power: number;
    combat: number;
  };
  appearance: {
    gender: string;
    race: string;
    height: string[];
    weight: string[];
    eyeColor: string;
    hairColor: string;
  };
  biography: {
    fullName: string;
    alterEgos: string;
    aliases: string[];
    placeOfBirth: string;
    firstAppearance: string;
    publisher: string;
    alignment: string;
  };
  work: {
    occupation: string;
    base: string;
  };
  connections: {
    groupAffiliation: string;
    relatives: string;
  };
  // --- FIN AJOUT ---
  
  createdAt: string; // Vient en string du JSON de l'API
  updatedAt: string; // Vient en string du JSON de l'API
}