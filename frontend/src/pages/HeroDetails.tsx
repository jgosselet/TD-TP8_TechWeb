import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import heroApi from '../api/heroApi';
import type { Hero } from '../types/Hero'; 
import { useAuth } from '../context/AuthContext';

// --- Composant utilitaire (pour le style) ---
const InfoSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>{title}</h3>
    {children}
  </div>
);

// --- Composant utilitaire (pour le style) ---
const InfoRow: React.FC<{ label: string, value: React.ReactNode }> = ({ label, value }) => (
  <p style={{ margin: '0.5rem 0' }}>
    <strong style={{ color: '#555' }}>{label}:</strong> {value || 'N/A'}
  </p>
);

// === COMPOSANT PRINCIPAL ===
const HeroDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAdmin, isEditor } = useAuth(); 

  const [hero, setHero] = useState<Hero | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchHero = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await heroApi.getHeroById(id);
        setHero(data);
      } catch (err) {
        setError('Erreur: Impossible de charger le héros.');
      } finally {
        setLoading(false);
      }
    };
    fetchHero();
  }, [id]);

  const handleDelete = async () => {
    if (hero && window.confirm('Êtes-vous sûr de vouloir supprimer ce héros ?')) {
      try {
        await heroApi.deleteHero(hero._id);
        navigate('/'); 
      } catch (err) {
        setError('Erreur lors de la suppression.');
      }
    }
  };

  if (loading) return <p style={{ textAlign: 'center' }}>Chargement...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;
  if (!hero) return <p style={{ textAlign: 'center' }}>Héros non trouvé.</p>;

  return (
    <div style={containerStyle}>
      
      {/* --- BOUTON DE RETOUR AJOUTÉ --- */}
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
          &larr; Revenir au tableau de bord
        </Link>
      </div>
      {/* --- FIN DE L'AJOUT --- */}

      <div style={headerStyle}>
        <h1>{hero.nom}</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {isEditor && <Link to={`/edit/${hero._id}`}><button style={{ backgroundColor: '#007bff', color: 'white' }}>Modifier</button></Link>}
          {isAdmin && <button onClick={handleDelete} style={{ backgroundColor: '#dc3545', color: 'white' }}>Supprimer</button>}
        </div>
      </div>

      <div style={contentWrapperStyle}>
        {/* === COLONNE DE GAUCHE (IMAGE) === */}
        <div style={imageContainerStyle}>
          <img src={hero.image} alt={hero.nom} style={imageStyle} />
        </div>

        {/* === COLONNE DE DROITE (INFOS) === */}
        <div style={infoContainerStyle}>
          
          <InfoSection title="Biographie">
            <InfoRow label="Nom complet" value={hero.biography.fullName || hero.alias} />
            <InfoRow label="Alter Egos" value={hero.biography.alterEgos} />
            <InfoRow label="Alignement" value={hero.biography.alignment} />
            <InfoRow label="Description (Occupation)" value={hero.work.occupation} />
            <InfoRow label="Base d'opérations" value={hero.work.base} />
          </InfoSection>

          <InfoSection title="Apparence">
            <InfoRow label="Genre" value={hero.appearance.gender} />
            <InfoRow label="Race" value={hero.appearance.race} />
            <InfoRow label="Taille" value={hero.appearance.height[1]} />
            <InfoRow label="Poids" value={hero.appearance.weight[1]} />
            <InfoRow label="Couleur des yeux" value={hero.appearance.eyeColor} />
            <InfoRow label="Couleur des cheveux" value={hero.appearance.hairColor} />
          </InfoSection>

          <InfoSection title="Stats de Pouvoir">
            {Object.entries(hero.powerstats).map(([stat, value]) => (
              <InfoRow key={stat} label={stat.charAt(0).toUpperCase() + stat.slice(1)} value={value} />
            ))}
          </InfoSection>

          <InfoSection title="Connexions">
            <InfoRow label="Affiliation" value={hero.connections.groupAffiliation} />
            <InfoRow label="Parents" value={hero.connections.relatives} />
          </InfoSection>
          
        </div>
      </div>
    </div>
  );
};

// === STYLES ===

const containerStyle: React.CSSProperties = {
  maxWidth: '900px',
  margin: '2rem auto',
  padding: '2rem',
  border: '1px solid #eee',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  backgroundColor: 'white',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: '2px solid #f4f4f4',
  paddingBottom: '1rem',
};

const contentWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap', 
  gap: '2rem',
  marginTop: '1.5rem',
};

const imageContainerStyle: React.CSSProperties = {
  flex: '1 1 300px',
  minWidth: '250px',
};

const imageStyle: React.CSSProperties = {
  width: '100%',
  height: 'auto',
  maxHeight: '500px',
  objectFit: 'cover',
  borderRadius: '8px',
};

const infoContainerStyle: React.CSSProperties = {
  flex: '2 1 400px',
};

export default HeroDetails;