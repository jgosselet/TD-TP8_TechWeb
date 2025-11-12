import React from 'react';
import type { Hero } from '../types/Hero';
import { Link } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext';

interface HeroCardProps {
  hero: Hero;
  onDelete: (id: string) => void;
}

const HeroCard: React.FC<HeroCardProps> = ({ hero, onDelete }) => {
  const { isAdmin, isEditor } = useAuth();
  

  const cardStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    // margin: '0.5rem', // <-- Supprimé (géré par 'gap' dans le Dashboard)
    // width: '250px', // <-- Supprimé (géré by 'gridTemplateColumns' dans le Dashboard)
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    backgroundColor: 'white', // Force un fond blanc
    display: 'flex', 
    flexDirection: 'column', 
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '4px',
  };
  
  const contentStyle: React.CSSProperties = {
    flexGrow: 1, // Fait en sorte que le contenu pousse les boutons vers le bas
  };

  const buttonContainerStyle: React.CSSProperties = {
    marginTop: '1rem',
    display: 'flex',
    justifyContent: 'space-between'
  };

  return (
    <div style={cardStyle}>
      <img src={hero.image} alt={hero.nom} style={imageStyle} />
      
      {/* Conteneur pour le texte, pour forcer les boutons à être en bas */}
      <div style={contentStyle}> 
        <Link to={`/hero/${hero._id}`} style={{ textDecoration: 'none', color: '#333' }}>
          <h3 style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>{hero.nom}</h3>
        </Link>
        <p style={{ fontSize: '0.9rem', color: '#555', margin: '0.25rem 0' }}>Alias: {hero.alias}</p>
        <p style={{ fontSize: '0.9rem', color: '#555', margin: '0.25rem 0' }}>Univers: {hero.univers}</p>
      </div>
      
      <div style={buttonContainerStyle}>
        {isEditor && (
          <Link to={`/edit/${hero._id}`}>
            <button style={{ backgroundColor: '#007bff', color: 'white' }}>Modifier</button>
          </Link>
        )}
        {isAdmin && (
          <button onClick={() => onDelete(hero._id)} style={{ backgroundColor: '#dc3545', color: 'white' }}>
            Supprimer
          </button>
        )}
      </div>
    </div>
  );
};

export default HeroCard;