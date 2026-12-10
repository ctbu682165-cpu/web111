// Menu data grouped by country code
const menuSets = {
US: [
{ name: "Classic Ribeye Steak", desc: "12oz grass-fed ribeye, garlic butter, roasted potatoes", price: "$38" },
{ name: "Caesar Salad", desc: "Romaine, parmesan, homemade croutons", price: "$14" },
{ name: "New York Cheesecake", desc: "Vanilla cheesecake with berry compote", price: "$12" }
],
GB: [
{ name: "Beef Wellington", desc: "Tender fillet, mushroom duxelles, puff pastry", price: "£42" },
{ name: "English Onion Soup", desc: "Caramelised onion, beef stock, cheddar crouton", price: "£11" },
{ name: "Sticky Toffee Pudding", desc: "Warm date cake, toffee sauce, vanilla ice cream", price: "£9" }
],
FR: [
{ name: "Coq au Vin", desc: "Chicken braised in red wine, lardons & mushrooms", price: "€32" },
{ name: "French Onion Soup", desc: "Slow caramelized onions, gruyère, baguette", price: "€13" },
{ name: "Crème Brûlée", desc: "Vanilla custard with caramelized sugar crust", price: "€10" }
],
default: [
{ name: "Signature Sirloin Steak", desc: "Grilled sirloin, seasonal vegetables, red wine sauce", price: "€34" },
{ name: "Mixed Green Salad", desc: "Fresh greens, cherry tomato, balsamic dressing", price: "€12" },
{ name: "Tiramisu", desc: "Italian coffee mascarpone dessert", price: "€11" }
]
};

function renderMenu(countryCode) {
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

// Fetch visitor's country by public geo-IP service
async function detectGeo() {
try {
const res = await fetch("https://ipapi.co/json/");
const data = await res.json();
renderMenu(data.country_code);
} catch (err) {
console.warn("Geo detection failed, use default menu", err);
renderMenu(null);
}
}

detectGeo();
