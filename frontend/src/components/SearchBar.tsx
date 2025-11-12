import React from 'react';

// Interface pour les nouvelles props (fonctions de rappel)
interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  universFilter: string;
  onUniversChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  searchQuery, 
  onSearchChange, 
  universFilter, 
  onUniversChange 
}) => {

  return (
    <div style={{ margin: '1rem 0', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Rechercher par nom..."
        value={searchQuery}
        onChange={onSearchChange} // Se déclenche à chaque frappe
        style={{ padding: '0.5rem', flexGrow: 1, minWidth: '200px', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      
      <select 
        value={universFilter} 
        onChange={onUniversChange} // Se déclenche au changement
        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
      >
        <option value="">Tous les univers</option>
        <option value="Marvel">Marvel</option>
        <option value="DC">DC</option>
        <option value="Autre">Autre</option>
      </select>
    </div>
  );
};

export default SearchBar;