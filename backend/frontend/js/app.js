// Register user
async function registerUser(name, email, password) {
  const res = await fetch("http://localhost:5000/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();
  alert(data.message || data.error);
}

// Login user
async function loginUser(email, password) {
  const res = await fetch("http://localhost:5000/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (data.user) {
    localStorage.setItem("user", JSON.stringify(data.user));
    alert("Welcome " + data.user.name);
  } else {
    alert(data.error);
  }
}

// Add to Wishlist
async function addToWishlist(productName) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Please login first!");
    return;
  }
  const res = await fetch(`http://localhost:5000/api/users/${user._id}/wishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ product: productName })
  });
  const data = await res.json();
  alert(data.message || "Wishlist updated");
}

// Add to Cart
async function addToCart(productName) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Please login first!");
    return;
  }
  const res = await fetch(`http://localhost:5000/api/users/${user._id}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ product: productName, quantity: 1 })
  });
  const data = await res.json();
  alert(data.message || "Cart updated");
}



