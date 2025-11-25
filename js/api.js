const API_BASE = "https://dragonball-api.com/api";


async function apiGet(path) {
const res = await fetch(API_BASE + path);
if (!res.ok) throw new Error("Error en la API");
return await res.json();
}