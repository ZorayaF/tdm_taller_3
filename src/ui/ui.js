export function showPokemon(pokemon) {
  if (!pokemon) return;

  document.getElementById("pokemon-img").src = pokemon.sprite;
  document.getElementById("pokemon-name").textContent = capitalize(pokemon.name);
  document.getElementById("pokemon-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

  const typesDiv = document.querySelector(".types");
  typesDiv.innerHTML = "";
  pokemon.types.forEach(t => {
    const span = document.createElement("span");
    span.classList.add("type", t);
    span.textContent = capitalize(t);
    typesDiv.appendChild(span);
  });

  // Asignar función de apertura
  document.getElementById("pokemon-img").onclick = () => showModal(pokemon);
}

export function showModal(pokemon) {
  const modal = document.getElementById("pokemon-modal");

  // Llenar datos
  document.getElementById("modal-name").textContent = capitalize(pokemon.name);
  document.getElementById("modal-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");
  document.getElementById("modal-img").src = pokemon.sprite;
  document.getElementById("modal-height").textContent = (pokemon.height / 10) + "m";
  document.getElementById("modal-weight").textContent = (pokemon.weight / 10) + "kg";

  // Habilidades
  const abilitiesList = document.getElementById("modal-abilities");
  abilitiesList.innerHTML = pokemon.abilities
    .map(a => `<li style="text-transform: capitalize;">• ${a}</li>`)
    .join("");

  // Estadísticas
  const statsList = document.getElementById("modal-stats");
  statsList.innerHTML = "";
  pokemon.stats.forEach(s => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${s.name.toUpperCase()}</span> <strong>${s.base}</strong>`;
    statsList.appendChild(li);
  });

  modal.classList.remove("hidden");
}

/* --- LÓGICA DE CIERRE ÚNICA --- */
const modal = document.getElementById("pokemon-modal");

modal.addEventListener("click", (event) => {
  if (event.target.closest("#close-modal") || event.target === modal) {
    modal.classList.add("hidden");
  }
});

function capitalize(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}
