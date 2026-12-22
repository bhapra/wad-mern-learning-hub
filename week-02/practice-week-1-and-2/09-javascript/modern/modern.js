document.getElementById("btn").addEventListener("click", () => {

    let quantity = document.getElementById("quantity").value;
    let total = 120 * quantity;

    document.getElementById("result").textContent = "Total: ₹" + total;

});