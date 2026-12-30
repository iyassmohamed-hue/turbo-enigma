let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();

  alert(name + " ajouté au panier !");
}

function updateCart() {
  const items = document.getElementById("cart-items");
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");

  items.innerHTML = "";

  let sum = 0;

  cart.forEach((product, index) => {
    sum += product.price;

    items.innerHTML += `
      <div class="cart-item">
        <span>${product.name}<br>${product.price} DH</span>
        <button onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });

  count.textContent = cart.length;
  total.textContent = sum;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function toggleCart() {
  document.getElementById("cart-panel")
    .classList.toggle("active");
}

function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  let message = "Bonjour CAFÉSIMO ! Je souhaite commander :\n\n";
  let total = 0;

  cart.forEach(product => {
    message += product.name + " - " + product.price + " DH\n";
    total += product.price;
  });

  message += "\nTotal : " + total + " DH";

  const phone = "212617-225045";


  window.open(
    "https://wa.me/" + phone + "?text=" +
    encodeURIComponent(message),
    "_blank"
  );
}