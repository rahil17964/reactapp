import { memo } from 'react';

// React.memo — wraps the component so it only re-renders when its props change
// Example: if favorites change for another card, this card skips re-render when its props stay the same
function PokemonCard({ pokemon, isFavorite, onCardClick, onToggleFavorite }) {
  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    onToggleFavorite(pokemon.id);
  };

  return (
    <div className="pokemon-card" onClick={() => onCardClick(pokemon)}>
      <button
        type="button"
        className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        onClick={handleFavoriteClick}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <img src={pokemon.image} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
    </div>
  );
}

export default memo(PokemonCard);
