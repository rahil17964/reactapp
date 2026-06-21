function PokemonModal({ pokemon, loading, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose}>
          ×
        </button>

        {loading ? (
          <p className="message loading">Loading details...</p>
        ) : (
          <>
            <h2>{pokemon.name}</h2>
            <img
              className="modal-image"
              src={pokemon.image}
              alt={pokemon.name}
            />

            <div className="modal-details">
              <p>
                <strong>Height:</strong> {pokemon.height / 10} m
              </p>
              <p>
                <strong>Weight:</strong> {pokemon.weight / 10} kg
              </p>
              <p>
                <strong>Base Experience:</strong> {pokemon.base_experience}
              </p>
              <p>
                <strong>Types:</strong>{' '}
                {pokemon.types.map((t) => t.type.name).join(', ')}
              </p>
              <p>
                <strong>Abilities:</strong>{' '}
                {pokemon.abilities.map((a) => a.ability.name).join(', ')}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PokemonModal;
