function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));

  // Redirect sa continuation page
  window.location.href = "zpizzapage.html";
}
