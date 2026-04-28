function PokemonCard({ pokemon, onSelect, isSelected }) {
  const types = pokemon.types.map((typeInfo) => typeInfo.type.name);

  return (
    <article
      className={`pokemon-card ${isSelected ? "selected-card" : ""}`}
      onClick={() => onSelect(pokemon)}
    >
      <div>
        <p className="pokemon-number">#{pokemon.id}</p>
        <h3>{pokemon.name}</h3>

        <p className="pokemon-types">{types.join(", ")}</p>
      </div>

      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
    </article>
  );
}

export default PokemonCard;