const products = [
  {
    id: 1,
    name: "ZARA R1 STEALTH",
    category: "Full Face",
    price: 5499,
    old: 6999,
    rating: 4.8,
    reviews: 126,
    badge: "NEW ARRIVAL"
  },
  {
    id: 2,
    name: "ZARA R2 STREET PRO",
    category: "Full Face",
    price: 4299,
    old: 5499,
    rating: 4.7,
    reviews: 84,
    badge: "BEST SELLER"
  },
  {
    id: 3,
    name: "ZARA URBAN X",
    category: "Open Face",
    price: 2899,
    old: 3499,
    rating: 4.6,
    reviews: 58,
    badge: "CITY PICK"
  },
  {
    id: 4,
    name: "ZARA VENTURE M",
    category: "Modular",
    price: 6999,
    old: 7999,
    rating: 4.9,
    reviews: 41,
    badge: "PREMIUM"
  },
  {
    id: 5,
    name: "ZARA R3 NIGHT",
    category: "Full Face",
    price: 4799,
    old: 5999,
    rating: 4.5,
    reviews: 39,
    badge: "SALE"
  },
  {
    id: 6,
    name: "ZARA CLASSIC 01",
    category: "Open Face",
    price: 2199,
    old: 2699,
    rating: 4.4,
    reviews: 31,
    badge: "VALUE"
  },
  {
    id: 7,
    name: "ZARA TOURER",
    category: "Modular",
    price: 6199,
    old: 6999,
    rating: 4.7,
    reviews: 27,
    badge: "TOURING"
  },
  {
    id: 8,
    name: "ZARA R4 CARBON",
    category: "Full Face",
    price: 8999,
    old: 10999,
    rating: 5.0,
    reviews: 18,
    badge: "LIMITED"
  }
];

let activeCategory = "All";

let cart = JSON.parse(
  localStorage.getItem("zaraCart") || "[]"
);

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const toast = document.getElementById("toast");

function money(number) {
  return "₹" + number.toLocaleString("en-IN");
}

function stars(rating) {
  return "★★★★★"
    .split("")
    .map((star, index) =>
      index < Math.round(rating) ? "★" : "☆"
    )
    .join("");
}

function filteredProducts() {
  let list = products.filter(
    product =>
      activeCategory === "All" ||
      product.category === activeCategory
  );

  const sort = document.getElementById("sortSelect").value;

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  }

  const search =
    document
      .getElementById("searchInput")
      .value
      .toLowerCase()
      .trim();

  if (search) {
    list = list.filter(product =>
      `${product.name} ${product.category}`
        .toLowerCase()
        .includes(search)
    );
  }

  return list;
}

function renderProducts() {
  grid.innerHTML = filteredProducts()
    .map(
      product => `
      <article class="product-card">

        <div class="product-image">

          <span class="badge">
            ${product.badge}
          </span>

          <button
            class="heart"
            onclick="toggleWish(this)"
            aria-label="Wishlist"
          >
            ♡
          </button>

        </div>

        <div class="product-info">

          <h3>${product.name}</h3>

          <div>
            <span class="stars">
              ${stars(product.rating)}
            </span>

            <span class="reviews">
              ${product.rating} (${product.reviews})
            </span>
          </div>

          <div class="price">
            ${money(product.price)}

            <span class="old">
              ${money(product.old)}
            </span>
          </div>

          <button
            class="buy-btn"
            onclick="addToCart(${product.id})"
          >
            ADD TO CART
          </button>

        </div>

      </article>
      `
    )
    .join("");
}

function saveCart() {
  localStorage.setItem(
    "zaraCart",
    JSON.stringify(cart)
  );

  updateCart();
}

function addToCart(id) {
  const existing = cart.find(
    item => item.id === id
  );

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id: id,
      qty: 1
    });
  }

  saveCart();

  openCart();

  showToast("Added to cart ✓");
}

function updateCart() {
  const totalItems = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  cartCount.textContent = totalItems;

  const cartItems =
    document.getElementById("cartItems");

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty">
        Your cart is empty.
        <br><br>
        Pick a helmet and start your next ride.
      </div>
    `;

    document.getElementById("cartTotal").textContent =
      "₹0";

    return;
  }

  let total = 0;

  cartItems.innerHTML = cart
    .map(item => {

      const product = products.find(
        product => product.id === item.id
      );

      total += product.price * item.qty;

      return `
        <div class="cart-row">

          <div class="mini-img">
            🪖
          </div>

          <div>

            <b>${product.name}</b>

            <div>
              ${money(product.price)}
            </div>

            <div class="qty">

              <button
                onclick="changeQty(${product.id}, -1)"
              >
                −
              </button>

              ${item.qty}

              <button
                onclick="changeQty(${product.id}, 1)"
              >
                +
              </button>

            </div>

          </div>

          <button
            class="heart"
            onclick="removeItem(${product.id})"
          >
            ×
          </button>

        </div>
      `;
    })
    .join("");

  document.getElementById("cartTotal").textContent =
    money(total);
}

function changeQty(id, amount) {
  const item = cart.find(
    product => product.id === id
  );

  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(
      product => product.id !== id
    );
  }

  saveCart();
}

function removeItem(id) {
  cart = cart.filter(
    item => item.id !== id
  );

  saveCart();

  showToast("Removed from cart");
}

function openCart() {
  cartDrawer.classList.add("open");
  backdrop.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  backdrop.classList.remove("open");
}

function showToast(message) {
  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function toggleWish(button) {
  if (button.textContent.trim() === "♡") {
    button.textContent = "♥";
    showToast("Added to wishlist ♥");
  } else {
    button.textContent = "♡";
    showToast("Removed from wishlist");
  }
}

/* CATEGORY FILTER */

document
  .querySelectorAll(".category-card")
  .forEach(button => {

    button.addEventListener("click", () => {

      activeCategory =
        button.dataset.category;

      document
        .querySelectorAll(".category-card")
        .forEach(card =>
          card.classList.remove("active")
        );

      button.classList.add("active");

      renderProducts();

      document
        .getElementById("shop")
        .scrollIntoView({
          behavior: "smooth"
        });
    });
  });

/* SORT */

document
  .getElementById("sortSelect")
  .addEventListener(
    "change",
    renderProducts
  );

/* SEARCH */

document
  .getElementById("searchInput")
  .addEventListener(
    "input",
    renderProducts
  );

document
  .getElementById("searchBtn")
  .addEventListener("click", () => {

    document
      .getElementById("searchPanel")
      .classList.toggle("open");

  });

/* SEARCH ENTER */

document
  .getElementById("searchInput")
  .addEventListener(
    "keydown",
    event => {

      if (event.key === "Enter") {

        document
          .getElementById("shop")
          .scrollIntoView({
            behavior: "smooth"
          });

      }

    }
  );

/* MOBILE MENU */

document
  .querySelector(".menu-btn")
  .addEventListener("click", () => {

    document
      .getElementById("mobileMenu")
      .classList.toggle("open");

  });

/* CART */

document
  .getElementById("cartBtn")
  .addEventListener(
    "click",
    openCart
  );

document
  .getElementById("bottomCart")
  .addEventListener(
    "click",
    openCart
  );

document
  .getElementById("closeCart")
  .addEventListener(
    "click",
    closeCart
  );

backdrop.addEventListener(
  "click",
  closeCart
);

/* FILTER */

document
  .getElementById("filterBtn")
  .addEventListener("click", () => {

    document
      .getElementById("categories")
      .scrollIntoView({
        behavior: "smooth"
      });

  });

/* CHECKOUT */

document
  .getElementById("checkoutBtn")
  .addEventListener(
    "click",
    () => {

      if (!cart.length) {
        showToast("Your cart is empty");
        return;
      }

      showToast(
        "Checkout system coming soon"
      );

    }
  );

/* INITIALIZE */

updateCart();
renderProducts();
