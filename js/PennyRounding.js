/*
 * Penny Rounding Calculator
 * Author: Tyler Przybilla
 * Purpose: Calculate McDonald's new penny rounding total
 */

var total = 0;
var prices = [];

// Format number as price string
function formatPrice(amount) {
    return "$" + amount.toFixed(2);
}

// Add a price to the order
function addPrice() {
    var priceInput = document.getElementById("priceInput").value;
    var price = Number(priceInput);

    if (price <= 0) return;

    price = Math.round(price * 100) / 100;
    total += price;
    prices.push(price);

    displaySubtotal();
    document.getElementById("priceInput").value = "";
}

// Display subtotal and list of prices
function displaySubtotal() {
    var output = "";
    for (var i = 0; i < prices.length; i++) {
        output += "Item " + (i + 1) + ": " + formatPrice(prices[i]) + "<br>";
    }
    output += "<br><strong>Subtotal: " + formatPrice(total) + "</strong>";
    document.getElementById("subtotalDisplay").innerHTML = output;
}

// Calculate and display rounded total
function calculateTotal() {
    if (total === 0) return;

    var roundedTotal = getRoundedTotal(total);
    var difference = total - roundedTotal;

    document.getElementById("originalDisplay").textContent = "Original Total: " + formatPrice(total);
    document.getElementById("roundedDisplay").textContent = "Rounded Total: " + formatPrice(roundedTotal);

    var diffDisplay = document.getElementById("differenceDisplay");
    if (difference > 0) {
        diffDisplay.textContent = "You save: " + formatPrice(difference);
        diffDisplay.style.color = "green";
    } else if (difference < 0) {
        diffDisplay.textContent = "Additional cost: " + formatPrice(Math.abs(difference));
        diffDisplay.style.color = "red";
    } else {
        diffDisplay.textContent = "No change needed";
        diffDisplay.style.color = "black";
    }
}

// McDonald's penny rounding rules
function getRoundedTotal(amount) {
    var cents = Math.round(amount * 100) % 100;
    var lastDigit = cents % 10;
    var adjust = 0;

    if (lastDigit === 1 || lastDigit === 2) adjust = -lastDigit;
    else if (lastDigit === 3 || lastDigit === 4 || lastDigit === 6 || lastDigit === 7) adjust = 5 - lastDigit;
    else if (lastDigit === 8 || lastDigit === 9) adjust = 10 - lastDigit;

    return amount + adjust / 100;
}

// Reset all totals and displays
function clearTotal() {
    total = 0;
    prices = [];
    document.getElementById("subtotalDisplay").innerHTML = "Subtotal: $0.00";
    document.getElementById("originalDisplay").textContent = "";
    document.getElementById("roundedDisplay").textContent = "";
    var diffDisplay = document.getElementById("differenceDisplay");
    diffDisplay.textContent = "";
    diffDisplay.style.color = "black";
    document.getElementById("priceInput").value = "";
}
