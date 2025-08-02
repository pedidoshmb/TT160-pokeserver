import { Router } from "express";
import {
  hola,
  createPokemon,
  getPokemons,
} from "../controllers/pokemon.controllers.js";

const router = Router();

// Ruta de prueba para verificar que el controlador funciona
router.get("/hola", hola);
// Definición de las rutas
router.post("/create", createPokemon);
router.get("/", getPokemons); // Nueva ruta GET para obtener todos los Pokémon

export default router;
