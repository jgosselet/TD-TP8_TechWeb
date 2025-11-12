import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import HeroForm from '../components/HeroForm';
import heroApi from '../api/heroApi';
import type { Hero } from '../types/Hero';

const EditHero = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // State pour stocker les données du héros à éditer
  const [heroToEdit, setHeroToEdit] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    
    const fetchHero = async () => {
      try {
        const heroData = await heroApi.getHeroById(id);
        
        // Convertir le tableau de pouvoirs en string pour le formulaire
        const formattedData = {
          ...heroData,
          pouvoirs: heroData.pouvoirs.join(', '), // ['a', 'b'] -> "a, b"
        };
        setHeroToEdit(formattedData);
      } catch (error) {
        console.error("Erreur lors du chargement du héros:", error);
        navigate('/'); // Redirige si le héros n'est pas trouvé
      }
    };
    fetchHero();
  }, [id, navigate]);

  const handleSubmit = async (formData: FormData) => {
    if (!id) return;
    try {
      await heroApi.updateHero(id, formData);
      navigate('/'); // Redirige vers le Dashboard après succès
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
      alert('Erreur lors de la mise à jour.');
    }
  };

  // Afficher un chargement tant que les données ne sont pas prêtes
  if (!heroToEdit) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Chargement du héros...</p>;
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Modifier: {heroToEdit.nom}</h2>
      <HeroForm
        initialValues={heroToEdit}
        onSubmit={handleSubmit}
        isEditMode={true}
      />
    </div>
  );
};

export default EditHero;