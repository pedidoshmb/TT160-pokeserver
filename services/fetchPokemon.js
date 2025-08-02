const fetchPokemon = async (pokemon_id) => {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemon_id}`
    );
    if (response.status === 404) {
      return null; // Pokémon no encontrado
    }
    let pokemon = await response.json();
    return pokemon;
  } catch (error) {
    console.error("Error al obtener Pokémon:", error);
    return error;
  }
};
export default fetchPokemon;
