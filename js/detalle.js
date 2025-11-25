const params = new URLSearchParams(window.location.search);
const id = params.get("id");
let chart;

async function loadDetail() {
  const char = await apiGet(`/characters/${id}`);
  const box = document.getElementById("character-detail");
  const description = char.description || "Sin descripción";

  box.innerHTML = `
    <h2>${char.name}</h2>
    <img src="${char.image}" width="220" alt="${char.name}">
    <p><strong>Raza:</strong> ${char.race || "Desconocida"}</p>
    <p><strong>Género:</strong> ${char.gender || "Desconocido"}</p>
    <p><strong>Descripción:</strong> ${description}</p>
    <p><strong>Ki:</strong> ${char.ki} | <strong>Max Ki:</strong> ${char.maxKi}</p>
    <button onclick="addFavorite(${char.id})">❤️ Favorito</button>
  `;

  // Obtener todos los personajes
  const allData = await apiGet("/characters?limit=200&page=1");
  const allChars = allData.items || allData;

  // Filtrar por la misma raza
  const sameRace = allChars.filter(c => c.race === char.race);

  const labels = sameRace.map(c => c.name);
  const values = sameRace.map(c => c.maxKi || 0);

  drawChart('bar', labels, values);

  document.getElementById('line-btn').onclick = () => drawChart('line', labels, values);
  document.getElementById('bar-btn').onclick = () => drawChart('bar', labels, values);
}

function drawChart(type, labels, values) {
  if (chart) chart.destroy();

  chart = new Chart(document.getElementById('powerChart'), {
    type,
    data: {
      labels,
      datasets: [{
        label: 'Max Ki por personaje',
        data: values,
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.label}: ${context.raw}`;
            }
          }
        }
      },
      scales: {
        y: { beginAtZero: true },
        x: {}
      }
    }
  });
}

function addFavorite(id) {
  const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
  if (!favs.includes(id)) favs.push(id);
  localStorage.setItem('favorites', JSON.stringify(favs));
  alert('Añadido a favoritos!');
}

loadDetail();
