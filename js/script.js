const products = [
    { id: 1, name: "WatchTech Sport X1", price: 189, image: "images/montre.jpg", desc: "Idéale pour le sport et le suivi de l'activité.", specs: "Autonomie : 7 jours<br>Compatibilité : Android et iPhone<br>Fonctions : GPS, podomètre, sommeil" },
    { id: 2, name: "WatchTech Fit Pro", price: 249, image: "images/montre2.jpg", desc: "Suivez vos performances et votre rythme cardiaque.", specs: "Autonomie : 10 jours<br>Compatibilité : Android et iPhone<br>Fonctions : cardio, GPS, 20 modes sport" },
    { id: 3, name: "WatchTech Elegance", price: 329, image: "images/montre3.jpg", desc: "Une montre élégante avec des fonctions intelligentes.", specs: "Autonomie : 5 jours<br>Compatibilité : Android et iPhone<br>Fonctions : appels, notifications, cardio" },
    { id: 4, name: "WatchTech Classic", price: 219, image: "images/montre4.jpg", desc: "Un design classique avec notifications et suivi du sommeil.", specs: "Autonomie : 6 jours<br>Compatibilité : Android et iPhone<br>Fonctions : sommeil, notifications, alarme" },
    { id: 5, name: "WatchTech Unique", price: 449, image: "images/montre5.jpg", desc: "Notre modèle de marque, modèle spécial.", specs: "Autonomie : 4 jours<br>Compatibilité : Android et iPhone<br>Fonctions : écran AMOLED, appels, cardio" },
    { id: 6, name: "WatchTech Sport Lite", price: 129, image: "images/montre6.jpg", desc: "Légère et abordable, parfaite pour débuter.", specs: "Autonomie : 12 jours<br>Compatibilité : Android et iPhone<br>Fonctions : podomètre, cardio, notifications" },
    { id: 7, name: "Bracelet Silicone", price: 29, image: "images/bracelet1.jpg", desc: "Bracelet de remplacement souple et résistant à l'eau.", specs: "Matière : silicone<br>Compatibilité : toutes les montres WatchTech<br>Taille : 20 mm" },
    { id: 8, name: "Bracelet Cuir", price: 49, image: "images/bracelet2.jpg", desc: "Bracelet de remplacement en cuir pour un style chic.", specs: "Matière : cuir<br>Compatibilité : toutes les montres WatchTech<br>Taille : 20 mm" }
];
const search = document.getElementById("search");
const category = document.getElementById("category");
const cards = document.querySelectorAll(".product-card");

function filterProducts() {
    const text = search.value.toLowerCase();
    const chosen = category.value;

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const matchText = name.includes(text);
        const matchCategory = chosen === "all" || card.dataset.category === chosen;

        card.style.display = (matchText && matchCategory) ? "" : "none";
    });
}

if (search && category) {
    search.addEventListener("input", filterProducts);
    category.addEventListener("change", filterProducts);

    if (location.hash) {
        category.value = location.hash.slice(1);
        filterProducts();
    }
}
const box = document.getElementById("product");

if (box) {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const p = products.find(item => item.id === id);

    if (p) {
        box.innerHTML = `
            <article class="product-detail">
                <img src="${p.image}" alt="${p.name}">
                <div class="product-info">
                    <h2>${p.name}</h2>
                    <p class="price">${p.price} DT</p>
                    <p>${p.desc}</p>
                    <h3>Caractéristiques</h3>
                    <p>${p.specs}</p>
                    <label>Quantité <input type="number" value="1" min="1"></label>
                    <button class="add-to-cart" data-id="${p.id}">Ajouter au panier</button>
                </div>
            </article>`;
    }
}
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || {};
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

document.addEventListener("click", e => {
    if (!e.target.classList.contains("add-to-cart")) return;

    const id = e.target.dataset.id;
    const input = e.target.parentElement.querySelector("input");
    const qty = input ? Number(input.value) : 1;

    const cart = getCart();
    cart[id] = (cart[id] || 0) + qty;
    saveCart(cart);
    alert("Produit ajouté au panier");
});
const cartBody = document.getElementById("cart-body");

function showCart() {
    const cart = getCart();
    let total = 0;
    cartBody.innerHTML = "";

    for (const id in cart) {
        const p = products.find(item => item.id === Number(id));
        const sub = p.price * cart[id];
        total += sub;

        cartBody.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.price} DT</td>
                <td><input type="number" min="1" value="${cart[id]}" class="qty" data-id="${id}"></td>
                <td>${sub} DT</td>
                <td><button class="remove" data-id="${id}">Supprimer</button></td>
            </tr>`;
    }

    if (total === 0) {
        cartBody.innerHTML = "<tr><td colspan='5'>Votre panier est vide.</td></tr>";
    }
    document.getElementById("total").textContent = total + " DT";
}

if (cartBody) {
    showCart();

    cartBody.addEventListener("change", e => {
        if (!e.target.classList.contains("qty")) return;
        const cart = getCart();
        cart[e.target.dataset.id] = Math.max(1, Number(e.target.value));
        saveCart(cart);
        showCart();
    });

    cartBody.addEventListener("click", e => {
        if (!e.target.classList.contains("remove")) return;
        const cart = getCart();
        delete cart[e.target.dataset.id];
        saveCart(cart);
        showCart();
    });
}
const orderForm = document.getElementById("order-form");

if (orderForm) {
    orderForm.addEventListener("submit", e => {
        e.preventDefault();

        if (Object.keys(getCart()).length === 0) {
            alert("Votre panier est vide.");
            return;
        }

        localStorage.removeItem("cart");
        alert("Merci ! Votre commande a bien été enregistrée.");
        location.href = "index.html";
    });
}