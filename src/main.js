import { fetchPokemon } from "./services/api.js";
import { showPokemon } from "./ui/ui.js";

let current = 25;

async function loadPokemon(id) {
  const card = document.querySelector(".pokedex-card");

  // 1. ANIMACIÓN DE SALIDA: 
  card.classList.add("is-changing");

  // 2. OBTENER DATOS 
  const pokemon = await fetchPokemon(id);

  // 3. ESPERAR Y ACTUALIZAR
  setTimeout(() => {
    if (pokemon) {
      showPokemon(pokemon);
    }
    // 4. ANIMACIÓN DE ENTRADA
    card.classList.remove("is-changing");
  }, 300);
}

// Carga Inicial
loadPokemon(current);

// --- Navegación ---

document.getElementById("next").addEventListener("click", () => {
  current++;
  loadPokemon(current);
});

document.getElementById("prev").addEventListener("click", () => {
  if (current > 1) {
    current--;
    loadPokemon(current);
  }
});
