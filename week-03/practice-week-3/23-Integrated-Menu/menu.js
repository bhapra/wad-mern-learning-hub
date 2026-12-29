// CampusBite menu, Week 3: the menu comes from menu.json
let dishes = [];

// Show a list of dishes as cards
function showMenu(list) {
    const menu = document.getElementById("menu");
    menu.innerHTML = "";

    if (list.length === 0) {
        menu.innerHTML = "<p>No dishes found.</p>";
        return;
    }

    list.forEach((dish) => {
        let badge = `<span class="badge bg-success">${dish.type}</span>`;
        if (dish.type === "Non-Veg") {
            badge = `<span class="badge bg-danger">${dish.type}</span>`;
        }

        let priceLine = `<p class="fw-bold mb-0">₹${dish.price}</p>`;
        if (dish.available === false) {
            priceLine = `<p class="text-secondary mb-0">Sold out today</p>`;
        }

        menu.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card p-3 h-100">
                    <h5>${dish.name} ${badge}</h5>
                    <p class="text-secondary mb-1">${dish.category}</p>
                    ${priceLine}
                </div>
            </div>`;
    });
}

// Load the menu: loading, data or error
async function loadMenu() {
    const status = document.getElementById("status");
    status.textContent = "Loading menu...";

    try {
        const response = await fetch("menu.json");
        dishes = await response.json();
        showMenu(dishes);
        status.textContent = "";
    } catch (error) {
        status.textContent = "Could not load the menu. Please try again.";
        status.style.color = "red";
    }
}

// Buttons and search use filter on the dishes we already loaded
document.getElementById("allBtn").addEventListener("click", () => {
    showMenu(dishes);
});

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
