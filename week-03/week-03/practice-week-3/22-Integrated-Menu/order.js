const food = document.getElementById("food");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
const form = document.getElementById("orderForm");

// Week 3: the food list comes from the SAME menu.json as the Menu page,
// so the prices always match.
async function loadFoodList() {
    try {
        const response = await fetch("menu.json");
        if (!response.ok) {
            throw new Error("Server said " + response.status);
        }
        const dishes = await response.json();

        // Show only the dishes that are available today
        const available = dishes.filter((dish) => dish.available);
        food.innerHTML += available
            .map((dish) => `<option value="${dish.price}">${dish.name} - ₹${dish.price}</option>`)
            .join("");
    } catch (error) {
        total.textContent = "Could not load the menu. Please refresh the page.";
    }
}

function calculateTotal() {
    const price = Number(food.value);
    const count = Number(quantity.value);
    if (count < 1 || !Number.isInteger(count)) {
        total.textContent = "Enter a valid quantity.";
    } else {
        total.textContent = "Total: ₹" + price * count;
    }
}

food.addEventListener("change", calculateTotal);
quantity.addEventListener("input", calculateTotal);

form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Order preview: " + total.textContent + ". No order was placed.");
});

form.addEventListener("reset", function () {
    total.textContent = "Total: ₹0";
});

loadFoodList();
