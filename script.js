function order() {
    let price = Number(document.getElementById("product").value);
    let quantity = Number(document.getElementById("quantity").value);
    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity!");
        return;
    }
    let total = price * quantity;
    document.getElementById("result").innerHTML =
        "Order Successful!<br>" +
        "Quantity: " + quantity + "<br>" +
        "Total Price: ₱" + total.toFixed(2);
}