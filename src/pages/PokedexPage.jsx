import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard.jsx";
import PokemonDetails from "../components/PokemonDetails.jsx";
import { getPokemonPage } from "../services/pokemonApi.js";

const LIMIT = 12;

function PokedexPage() {
  const [pokemonList, setPokemonList] = useState([]);
  const [page, setPage] = useState(0);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadPokemon() {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const offset = page * LIMIT;
        const data = await getPokemonPage(LIMIT, offset);

        setPokemonList(data.results);
        setSelectedPokemon(null);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadPokemon();
  }, [page]);

  function goToNextPage() {
    setPage(page + 1);
  }

  function goToPreviousPage() {
    if (page > 0) {
      setPage(page - 1);
    }
  }

  return (
  <section>
    <div className="page-header">
      <div>
        <h2>Pokédex</h2>
        <p>Browse Pokémon from the PokeAPI.</p>
      </div>

      <div className="pagination">
        <button onClick={goToPreviousPage} disabled={page === 0}>
          Previous
        </button>

        <span>Page {page + 1}</span>

        <button onClick={goToNextPage}>Next</button>
      </div>
    </div>

    {isLoading && <p>Loading Pokémon...</p>}

    {errorMessage && <p className="error-message">{errorMessage}</p>}

    {!isLoading && !errorMessage && (
      <div className="pokedex-layout">
        <div className="pokemon-grid">
          {pokemonList.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onSelect={setSelectedPokemon}
              isSelected={selectedPokemon?.id === pokemon.id}
            />
          ))}
        </div>

        <PokemonDetails pokemon={selectedPokemon} />
      </div>
    )}
  </section>
);
}

export default PokedexPage;