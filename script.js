let cartCount = 0;
let total = 0;

function addToCart(name, price){
cartCount++;
total += price;
document.getElementById("cartCount").innerText = cartCount;
alert(name + " added to cart!");
}