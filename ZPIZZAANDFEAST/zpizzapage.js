    // Show how many items are in the cart
    function displayCartCount() {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let countText = cart.length === 0 
        ? "No items yet." 
        : `You have ${cart.length} item${cart.length > 1 ? 's' : ''} in your cart.`;
      document.getElementById("cart-count").textContent = countText;
    }

    // After Add to Cart, balik sa order.html
    function goBackToOrder() {
      window.location.href = "order.html";
    }

    // Initialize
    displayCartCount();