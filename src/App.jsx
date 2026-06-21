import { useState, useEffect, useMemo } from 'react';
import SearchBar from './components/SearchBar';
import PokemonCard from './components/PokemonCard';
import PokemonModal from './components/PokemonModal';
import './App.css';

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // Lifecycle: Component Mount — runs once when App first appears on screen
  useEffect(() => {
    fetchPokemon();
  }, []);

  // Lifecycle: Component Update — runs whenever search text changes
  useEffect(() => {
    console.log('Search updated');
  }, [search]);

  // Lifecycle: Component Unmount — cleanup runs when App is removed from screen
  useEffect(() => {
    return () => {
      console.log('Component unmounted');
    };
  }, []);

  // API Integration — fetch first 50 Pokemon from PokeAPI
  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=50'
      );

      if (!response.ok) {
        throw new Error('Could not load Pokemon. Please try again later.');
      }

      const data = await response.json();

      const list = data.results.map((item) => {
        const id = item.url.split('/').filter(Boolean).pop();
        return {
          id: Number(id),
          name: item.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        };
      });

      setPokemon(list);
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  // useMemo — only recalculate filtered list when pokemon or search changes
  // Without useMemo, filtering would run on every re-render (e.g. when favorites change)
  const filteredPokemon = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return pokemon;
    }
    return pokemon.filter((item) => item.name.toLowerCase().includes(query));
  }, [pokemon, search]);

  const handleCardClick = async (pokemonItem) => {
    setSelectedPokemon(pokemonItem);
    setModalLoading(true);

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonItem.id}`
      );

      if (!response.ok) {
        throw new Error('Could not load Pokemon details.');
      }

      const details = await response.json();
      setSelectedPokemon({
        ...details,
        image: pokemonItem.image,
      });
    } catch (err) {
      setError(err.message);
      setSelectedPokemon(null);
    } finally {
      setModalLoading(false);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const closeModal = () => {
    setSelectedPokemon(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokédex Explorer</h1>
        <p>Browse, search, and save your favorite Pokemon</p>
      </header>

      <SearchBar search={search} onSearchChange={setSearch} />

      {/* Conditional Rendering — show different UI based on loading / error / data */}
      {loading && <p className="message loading">Loading Pokemon...</p>}

      {error && !loading && (
        <p className="message error">{error}</p>
      )}

      {!loading && !error && filteredPokemon.length === 0 && (
        <p className="message">No Pokemon found for &quot;{search}&quot;</p>
      )}

      {!loading && !error && filteredPokemon.length > 0 && (
        <div className="pokemon-grid">
          {filteredPokemon.map((item) => (
            <PokemonCard
              key={item.id}
              pokemon={item}
              isFavorite={favorites.includes(item.id)}
              onCardClick={handleCardClick}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}

      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          loading={modalLoading}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
