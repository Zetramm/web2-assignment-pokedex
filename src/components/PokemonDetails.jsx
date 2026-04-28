function PokemonDetails({ pokemon }) {
  if (!pokemon) {
    return (
      <section className="pokemon-details empty-details">
        <h3>No Pokémon selected</h3>
        <p>Click on a Pokémon card to see more information.</p>
      </section>
    );
  }

  const types = pokemon.types.map((typeInfo) => typeInfo.type.name);
  const abilities = pokemon.abilities.map(
    (abilityInfo) => abilityInfo.ability.name
  );

  return (
    <section className="pokemon-details">
      <div className="details-header">
        <div>
          <p className="pokemon-number">#{pokemon.id}</p>
          <h3>{pokemon.name}</h3>
          <p className="pokemon-types">{types.join(", ")}</p>
        </div>

        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
        />
      </div>

      <div className="details-section">
        <h4>Basic info</h4>

        <div className="info-grid">
          <p>
            <strong>Height:</strong> {pokemon.height / 10} m
          </p>
          <p>
            <strong>Weight:</strong> {pokemon.weight / 10} kg
          </p>
        </div>
      </div>

      <div className="details-section">
        <h4>Abilities</h4>

        <ul>
          {abilities.map((ability) => (
            <li key={ability}>{ability}</li>
          ))}
        </ul>
      </div>

      <div className="details-section">
        <h4>Stats</h4>

        <div className="stats-list">
          {pokemon.stats.map((statInfo) => (
            <div className="stat-row" key={statInfo.stat.name}>
              <span>{statInfo.stat.name}</span>
              <strong>{statInfo.base_stat}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PokemonDetails;