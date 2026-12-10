
// 带超时的 fetch 封装
async function fetchWithTimeout(url, timeoutMs = 4000) {
const controller = new AbortController();
const id = setTimeout(() => controller.abort(), timeoutMs);
try {
const res = await fetch(url, { signal: controller.signal });
clearTimeout(id);
return res;
} catch (e) {
clearTimeout(id);
throw e;
}
}

async function loadMenuJson() {
const res = await fetchWithTimeout("json.json");
if (!res.ok) throw new Error("json.json not found");
return await res.json();
}

function renderMenu(countryCode, menuSets) {
const noticeEl = document.getElementById("location-notice");
const menuEl = document.getElementById("menu-content");
const selectedMenu = menuSets[countryCode] || menuSets.default;
noticeEl.textContent = Menu loaded for region: ${countryCode || "global default"};
menuEl.innerHTML = "";
selectedMenu.forEach(item => {
const div = document.createElement("div");
div.className = "menu-item";
div.innerHTML = <h3>${item.name}</h3> <p>${item.desc}</p> <strong>${item.price}</strong>;
menuEl.appendChild(div);
});
}

async function detectGeo() {
let menuSets;
try {
menuSets = await loadMenuJson();
} catch (err) {
console.error("Load menu json error:", err);
document.getElementById("location-notice").textContent = "Menu file load failed.";
return;
}

try {
// 这里换成 ipinfo 备选，也可以换回 ipapi.co
const geoRes = await fetchWithTimeout("https://ipinfo.io/json");
if (!geoRes.ok) throw new Error("geo api bad response");
const geoData = await geoRes.json();
renderMenu(geoData.country, menuSets);
} catch (err) {
console.warn("Geo detect timeout/fail, use default menu:", err);
renderMenu(null, menuSets);
}
}

detectGeo();
