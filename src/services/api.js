import Pokemon from "../models/Pokemon.js";

const API_URL = "https://pokeapi.co/api/v2/pokemon/";

export async function fetchPokemon(id) {
  try {
    const res = await fetch(API_URL + id);
    const data = await res.json();

    // Extraer datos básicos
    const types = data.types.map(t => t.type.name);

    // 1. Extraer habilidades
    const abilities = data.abilities.map(a => a.ability.name);

    // 2. Extraer estadísticas
    const stats = data.stats.map(s => ({
      name: s.stat.name,
      base: s.base_stat
    }));

    // Retornar el objeto con los nuevos campos
    return new Pokemon(
      data.id,
      data.name,
      types,
      data.sprites.other["official-artwork"].front_default,
      data.height,
      data.weight,
      abilities,
      stats
    );
  } catch (error) {
    console.error(error);
    return null;
  }
}

