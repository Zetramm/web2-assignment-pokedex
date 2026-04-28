const BASE_URL = "https://pokeapi.co/api/v2";

// This function gets one page of Pokémon from the API.
// limit = how many Pokémon we want
// offset = where the page starts
export async function getPokemonPage(limit, offset) {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon list");
  }

  const data = await response.json();

  // The list endpoint only gives name + url.
  // To show images/types/etc., we need to fetch each Pokémon's own URL too.
  const detailedPokemon = await Promise.all(
    data.results.map(async (pokemon) => {
      const detailResponse = await fetch(pokemon.url);

      if (!detailResponse.ok) {
        throw new Error(`Failed to fetch ${pokemon.name}`);
      }

      return detailResponse.json();
    })
  );

  return {
    count: data.count,
    next: data.next,
    previous: data.previous,
    results: detailedPokemon,
  };
}