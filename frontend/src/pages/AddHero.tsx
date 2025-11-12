import { useNavigate } from 'react-router-dom';
import HeroForm from '../components/HeroForm';
import heroApi from '../api/heroApi';
import type { Hero } from '../types/Hero';

const AddHero = () => {
  const navigate = useNavigate();

  // 1. DÉFINIR LE TYPE ATTENDU (Corrigé pour correspondre à HeroForm)
  type HeroFormValues = Omit<Hero, '_id' | 'createdAt' | 'updatedAt' | 'pouvoirs' | 'image'> & { 
    pouvoirs: string; 
    image: any; 
  };

  // 2. APPLIQUER LE TYPE
  const initialValues: HeroFormValues = {
    nom: '',
    alias: '',
    univers: '' as 'Marvel' | 'DC' | 'Autre', // Le cast est toujours nécessaire
    description: '',
    pouvoirs: '',
    origine: '',
    premiereApparition: '',
    image: null // <-- Ceci est maintenant valide car le 'image: string' original a été omis
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      await heroApi.createHero(formData);
      navigate('/'); 
    } catch (error) {
      console.error("Erreur lors de la création du héros:", error);
      alert('Erreur lors de la création.');
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Ajouter un nouveau Héros</h2>
      <HeroForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        isEditMode={false}
      />
    </div>
  );
};

export default AddHero;