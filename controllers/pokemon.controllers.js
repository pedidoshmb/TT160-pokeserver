import pokemonModel from "../models/pokemon.model.js"
import PokemonModel from "../models/pokemon.model.js"
import fetchPokemon from "../services/fetchPokemon.js"

const hola = async (req, res) => {
  console.log("hola desde controlador");
  return res.status(200).send("Controlador de Pokémon");
};
// Función para crear un nuevo Pokémon
const createPokemon = async (req, res) => {
  try {
    // Validar que se envíe un ID de Pokémon
    const toCreate = fetchPokemon(req.body.pokemon_id);
    if (toCreate == null) {
      return res.status(404).send("Pokémon ID no encontrado");
    }

    const pokemon = new Pokemon(req.body);
    await pokemon.save();
    return res.status(201).json(pokemon);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(500).json({ message: "El Pokémon ya existe" });
    }
    console.error("Error al crear Pokémon:", error);
    return res.status(error.status || 500).json(error);
  }
};
// Nueva función para obtener todos los Pokémon
const getPokemons = async (req, res) => {
  try {
    const pokemons = await pokemonModel.find();
    return res.status(200).json(pokemons);
  } catch (error) {
    console.error("Error al obtener Pokémon:", error);
    return res.status(error.status || 500).json(error);
  }

  const getPokemonForPokedexStatus = async (req,res)=>{
    try {
        const {pokemon_id} = req.params// este es el numero en la pokedex del pokemon
        const pokemon = await fetchPokemon(pokemon_id)
        if(pokemon == null){
            return res.status(404).send("Pokemon no existe")
        }
        const data = await pokemonModel.find({"pokemon_id": pokemon_id})
        if (data.length == 0) {
          const pokemonStatus = {
            name:pokemon.name,
            pokemon_id: pokemon.id,
            view:false,
            catch:false,
            in_team:false,
            image: pokemon.sprites.front_default
          }
            return res.status(200).json(pokemonStatus)
        }
        
        console.log("data", data) 
        return res.status(200).json(data)
    } catch (error) {
        return error
    }
};

// Exportar las funciones del controlador
export { hola, createPokemon, getPokemons, getPokemonForPokedexStatus };
