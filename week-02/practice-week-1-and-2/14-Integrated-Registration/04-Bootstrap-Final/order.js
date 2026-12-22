const food = document.getElementById("food");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
const form = document.getElementById("orderForm");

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
