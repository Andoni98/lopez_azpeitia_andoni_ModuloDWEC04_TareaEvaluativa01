function loadFavorites() {
const ids = JSON.parse(localStorage.getItem("favorites") || "[]");
const list = document.getElementById("favorites-list");


if (ids.length === 0) {
list.innerHTML = "<p>No hay favoritos aún.</p>";
return;
}


Promise.all(ids.map(id => apiGet(`/characters/${id}`))).then(chars => {
render(chars);


document.getElementById("search").addEventListener("input", e => {
const txt = e.target.value.toLowerCase();
render(chars.filter(c => c.name.toLowerCase().includes(txt)));
});
});
}


function render(chars) {
const list = document.getElementById("favorites-list");
list.innerHTML = chars.map(c => `
<div class="card" onclick="location.href='detalle.html?id=${c.id}'">
<img src="${c.image}">
<h3>${c.name}</h3>
<button onclick=\"removeFavorite(${c.id});event.stopPropagation();\">❌ Eliminar</button>
</div>
`).join("");
}


function removeFavorite(id) {
let favs = JSON.parse(localStorage.getItem("favorites") || "[]");
favs = favs.filter(x => x !== id);
localStorage.setItem("favorites", JSON.stringify(favs));
loadFavorites();
}


loadFavorites();