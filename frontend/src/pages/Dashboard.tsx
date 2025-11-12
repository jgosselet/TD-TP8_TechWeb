import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import heroApi from '../api/heroApi';
import type { Hero } from '../types/Hero';
import HeroCard from '../components/HeroCard';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';

const dashboardStyle: React.CSSProperties = {
  padding: '1rem',
  maxWidth: '1400px', 
  margin: '0 auto', 
};

const heroListStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
  gap: '1.5rem', 
  marginTop: '1rem',
};


const Dashboard = () => {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isEditor } = useAuth(); 

  const [searchQuery, setSearchQuery] = useState('');
  const [universFilter, setUniversFilter] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  // Effet de "debounce"
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300); // Délai de 300ms

    return () => {
      clearTimeout(timerId);
    };
  }, [searchQuery]);

  // Fonction de chargement
  const fetchHeroes = async (filters: { univers?: string; search?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await heroApi.getAllHeroes(filters);
      setHeroes(data);
    } catch (err) {
      setError('Erreur lors du chargement des héros.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Effet principal de chargement
  useEffect(() => {
    fetchHeroes({ univers: universFilter, search: debouncedSearch });
  }, [debouncedSearch, universFilter]); 

  // Gestion de la suppression
  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce héros ?')) {
      try {
        await heroApi.deleteHero(id);
        setHeroes(heroes.filter(hero => hero._id !== id)); 
      } catch (err) {
        setError('Erreur lors de la suppression.');
      }
    }
  };

  return (
    <div style={dashboardStyle}> {/* Style appliqué ici */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Tableau de bord</h2>
        {isEditor && (
          <Link to="/add">
            <button style={{ padding: '0.7rem', backgroundColor: 'green', color: 'white' }}>
              + Ajouter un Héros
            </button>
          </Link>
        )}
      </div>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={(e) => setSearchQuery(e.target.value)}
        universFilter={universFilter}
        onUniversChange={(e) => setUniversFilter(e.target.value)}
      />

      {!loading && !error && (
        <h3 style={{ fontWeight: 'normal', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
          {heroes.length} héros trouvé(s)
        </h3>
      )}

      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {!loading && !error && (
        <div style={heroListStyle}> {/* Style appliqué ici */}
          {heroes.length > 0 ? (
            heroes.map(hero => (
              <HeroCard key={hero._id} hero={hero} onDelete={handleDelete} />
            ))
          ) : (
            <p>Aucun héros ne correspond à votre recherche.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;