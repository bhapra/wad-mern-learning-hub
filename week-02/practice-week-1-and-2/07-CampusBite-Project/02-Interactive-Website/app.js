// Find the HTML form and elements that we will read or update.
const form = document.getElementById("orderForm");
const food = document.getElementById("food");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
const message = document.getElementById("message");
const student = document.getElementById("student");
const key = "campusbite-favourite-food";
// Create the Bootstrap preview modal once.
const preview = new bootstrap.Modal(document.getElementById("orderPreview"));

// Read the selected option's data-price and multiply by quantity.
function getTotal() {
    const price = Number(food.selectedOptions[0].dataset.price || 0);
    return price * Number(quantity.value);
}

// Show a total only when both food and quantity are valid.
function updateTotal() {
    if (!food.value || !quantity.validity.valid || Number(quantity.value) < 1) {
        total.textContent = "Total: —";
    } else {
        total.textContent = "Total: ₹" + getTotal();
    }
}

// Recalculate on food selection or quantity input.
food.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);

// Native HTML validation runs first. Then check the trimmed name.
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Do not send a real order.

    if (student.value.trim().length < 3) {
        message.textContent = "Enter at least 3 characters in your name.";
        student.focus();
        return;
    }

    message.textContent = "";
    document.getElementById("summary").textContent =
        quantity.value + " × " + food.value + " = ₹" + getTotal();

    preview.show(); // Open the preview, not a confirmation.
});

// Restore the food preference when this page loads.
const savedFood = localStorage.getItem(key);
if (savedFood) {
    food.value = savedFood;
    message.textContent = "Saved food preference restored.";
}
updateTotal();

document.getElementById("saveFood").addEventListener("click", function () {
    if (!food.value) {
        message.textContent = "Choose a food item first.";
        return;
    }
    // Save only the food choice in this browser.
    localStorage.setItem(key, food.value);
    message.textContent = "Preference saved. Refresh to test.";
});

document.getElementById("clearFood").addEventListener("click", function () {
    localStorage.removeItem(key);
    message.textContent = "Saved preference cleared.";
});

form.addEventListener("reset", function () {
    message.textContent = "";
    setTimeout(updateTotal, 0); // Recalculate after the form resets.
});
