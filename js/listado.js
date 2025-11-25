let allCharacters = [];

async function getAllCharacters() {
  const all = [];
  let page = 1;
  let finished = false;

  while (!finished) {
    const data = await apiGet(`/characters?limit=20&page=${page}`);
    const items = data.items || data;

    if (items.length === 0) {
      finished = true;
    } else {
      all.push(...items);
      page++;
    }
  }

  return all;
}

async function loadCharacters() {
  allCharacters = await getAllCharacters();

  loadRaceFilter(allCharacters);
  renderList(allCharacters);

  // Activar filtros
  document.getElementById("search").addEventListener("input", applyFilters);
  document.getElementById("raceFilter").addEventListener("change", applyFilters);
}

// =====================
// GENERAR LISTA DE RAZAS
// =====================
function loadRaceFilter(chars) {
  const select = document.getElementById("raceFilter");

  // obtener razas únicas
  const races = [...new Set(chars.map(c => c.race).filter(r => r && r !== ""))].sort();

  races.forEach(r => {
    select.innerHTML += `<option value="${r}">${r}</option>`;
  });
}

// =====================
// APLICAR FILTROS
// =====================
function applyFilters() {
  const text = document.getElementById("search").value.toLowerCase();
  const race = document.getElementById("raceFilter").value;

  const filtered = allCharacters.filter(c => {
    const matchName = c.name.toLowerCase().includes(text);
    const matchRace = race === "" || c.race === race;
    return matchName && matchRace;
  });

  renderList(filtered);
}

// =====================
// RENDER LISTA PRINCIPAL
// =====================
function renderList(chars) {
  const list = document.getElementById("characters-list");

  const sorted = chars.sort((a, b) => (b.ki + b.maxKi) - (a.ki + a.maxKi));

  list.innerHTML = sorted
    .map(
      char => `
      <div class="card" onclick="location.href='detalle.html?id=${char.id}'">
        <img src="${char.image}">
        <h3>${char.name}</h3>
        <p>Raza: ${char.race || "Desconocida"}</p>
        <p>Ki: ${char.ki} | Max Ki: ${char.maxKi}</p>
      </div>
    `
    )
    .join("");
}

loadCharacters();
