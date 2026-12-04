
// Initial cart count
let cartCount = 0;

// Add product to cart
function addToCart() {

    cartCount++;

    // Update cart count on website
    document.getElementById("cart-count").innerText = cartCount;

    // Show message
    alert("Product added to cart successfully!");
}
