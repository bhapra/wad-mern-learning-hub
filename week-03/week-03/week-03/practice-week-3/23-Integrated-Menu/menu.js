// CampusBite menu, Week 3: the menu comes from menu.json
let dishes = [];

// One card for one dish (template literal + destructuring)
const makeCard = ({ name, category, type, price, available }) => {
    let badge = `<span class="badge bg-success">${type}</span>`;
    if (type === "Non-Veg") {
        badge = `<span class="badge bg-danger">${type}</span>`;
    }

    let priceLine = `<p class="fw-bold mb-0">₹${price}</p>`;
    if (!available) {
        priceLine = `<p class="text-secondary mb-0">Sold out today</p>`;
    }

    return `
        <div class="col-md-4 mb-3">
            <div class="card p-3 h-100">
                <h5>${name} ${badge}</h5>
                <p class="text-secondary mb-1">${category}</p>
                ${priceLine}
            </div>
        </div>
    `;
};

const showMenu = (list) => {
    if (list.length === 0) {
        document.getElementById("menu").innerHTML = "<p>No dishes found.</p>";
    } else {
        document.getElementById("menu").innerHTML = list.map(makeCard).join("");
    }
};

// Load the menu: loading, data or error
async function loadMenu() {
    const status = document.getElementById("status");
    status.className = "text-secondary";
    status.textContent = "Loading menu...";

    try {
        const response = await fetch("menu.json");
        if (!response.ok) {
            throw new Error("Server said " + response.status);
        }
        dishes = await response.json();
        showMenu(dishes);
        status.textContent = "";
    } catch (error) {
        status.className = "text-danger";
        status.textContent = "Could not load the menu. Please try again.";
    }
}

// Buttons and search use filter on the dishes we already loaded
document.getElementById("allBtn").addEventListener("click", () => showMenu(dishes));
document.getElementById("vegBtn").addEventListener("click", () => {
    showMenu(dishes.filter((dish) => dish.type === "Veg"));
});
document.getElementById("nonVegBtn").addEventListener("click", () => {
    showMenu(dishes.filter((dish) => dish.type === "Non-Veg"));
});
document.getElementById("search").addEventListener("input", () => {
    const text = document.getElementById("search").value.toLowerCase();
    showMenu(dishes.filter((dish) => dish.name.toLowerCase().includes(text)));
});

loadMenu();
