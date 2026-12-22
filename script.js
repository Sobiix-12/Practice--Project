const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Accessories",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
  },
  {
    id: 3,
    name: "Gaming Headset",
    category: "Audio",
    price: 4200,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Wearables",
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
  },
  {
    id: 5,
    name: "USB-C Hub",
    category: "Accessories",
    price: 2300,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&q=80",
  },
  {
    id: 6,
    name: "Laptop Stand",
    category: "Office",
    price: 8000,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80",
  },
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Show products on screen
function displayProducts(list) {
  productGrid.innerHTML = "";

  if (list.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="category">${product.category}</p>
        <p class="price">Rs. ${product.price.toLocaleString()}</p>
      </div>
      <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
}

// Add item to cart
function addToCart(id) {
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find((p) => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
}

// Change quantity
function changeQty(id, amount) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.qty += amount;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }

  updateCartUI();
}

// Remove item
function removeItem(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCartUI();
}

// Update cart display and total
function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = "Rs. " + totalPrice.toLocaleString();

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = "";
  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>Rs. ${item.price.toLocaleString()}</span>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeItem(${item.id})">x</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });
}

// Search filter
searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(text) ||
      p.category.toLowerCase().includes(text),
  );
  displayProducts(filtered);
});

// Open and close cart
cartBtn.addEventListener("click", () => {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
});

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add at least one item to your cart.");
    return;
  }
  alert("Order placed! Total: " + cartTotalEl.textContent);
  cart = [];
  updateCartUI();
  closeCart();
});

// Initial load
displayProducts(products);
