
const menuData = {
"US": [
{ name: "Steak", desc: "Beef steak with sauce", price: "$28" },
{ name: "Burger", desc: "Beef burger with fries", price: "$15" }
],
"FR": [
{ name: "Escargot", desc: "Garlic snails", price: "€22" },
{ name: "Coq au Vin", desc: "French chicken stew", price: "€26" }
],
"default": [
{ name: "Grilled Chicken", desc: "Simple grilled chicken", price: "$18" },
{ name: "Pasta", desc: "Cream pasta", price: "$14" }
]
};

function renderMenu(countryCode) {
const noticeEl = document.getElementById("location-notice");
const menuEl = document.getElementById("menu-content");
const selectedMenu = menuData[countryCode] || menuData.default;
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
// 兜底：3秒强制展示默认菜单
let done = false;
setTimeout(() => {
if (!done) {
done = true;
renderMenu(null);
}
}, 3000);

try {
const res = await fetch("https://ipinfo.io/json");
const info = await res.json();
done = true;
renderMenu(info.country);
} catch (e) {
if (!done) {
done = true;
renderMenu(null);
}
}
}

start();
