
async function loadMenuJson() {
const res = await fetch("json.json");
if (!res.ok) throw new Error("Cannot load json.json");
return res.json();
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

async function start() {
let menuSets;
try {
menuSets = await loadMenuJson();
} catch (err) {
console.error("json.json error:", err);
document.getElementById("location-notice").textContent = "Menu file missing!";
return;
}

// 兜底：3秒后强制显示默认菜单
let finished = false;
const fallbackTimer = setTimeout(() => {
if (!finished) {
console.log("Geo lookup timeout, fallback");
finished = true;
renderMenu(null, menuSets);
}
}, 3000);

try {
const geoRes = await fetch("https://api.ipgeolocation.io/ipgeo?apiKey=demo");
const geoData = await geoRes.json();
if (!finished) {
finished = true;
clearTimeout(fallbackTimer);
renderMenu(geoData.country_code2, menuSets);
}
} catch (e) {
if (!finished) {
finished = true;
clearTimeout(fallbackTimer);
renderMenu(null, menuSets);
}
}
}

start();
