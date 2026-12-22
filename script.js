let cartCount = 0;

// Add product to cart
function addToCart() {
  cartCount = cartCount + 1;

  document.getElementById("cart-count").textContent = cartCount;

  alert("Product added to cart!");
}

// Search products
function searchProducts() {
  let searchValue = document.getElementById("search").value.toLowerCase();

  let productCards = document.getElementsByClassName("product-card");

  for (let i = 0; i < productCards.length; i++) {
    let productName = productCards[i]
      .getElementsByTagName("h3")[0]
      .textContent.toLowerCase();

    if (productName.indexOf(searchValue) !== -1) {
      productCards[i].style.display = "";
    } else {
      productCards[i].style.display = "none";
    }
  }
}

// Scroll to products section
function showProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
}
