// backend/routes/userRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "Missing fields" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });
    await user.save();

    // do not send password in response
    const u = user.toObject();
    delete u.password;
    res.json({ message: "User registered", user: u });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    const u = user.toObject();
    delete u.password;
    res.json({ message: "Login successful", user: u });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* UPDATE USER (address, etc) */
router.put("/:id", async (req, res) => {
  try {
    const updates = req.body; // e.g. { address: "..." }
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!user) return res.status(404).json({ error: "User not found" });
    const u = user.toObject(); delete u.password;
    res.json({ message: "User updated", user: u });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* WISHLIST - add, get, delete */
router.post("/:id/wishlist", async (req, res) => {
  try {
    const { product } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.wishlist.push(product);
    await user.save();
    res.json({ message: "Added to wishlist", wishlist: user.wishlist });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/:id/wishlist", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("wishlist");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ wishlist: user.wishlist });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id/wishlist", async (req, res) => {
  try {
    const { product } = req.body; // product name to remove
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.wishlist = user.wishlist.filter(p => p !== product);
    await user.save();
    res.json({ message: "Removed from wishlist", wishlist: user.wishlist });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* CART - add/get/delete */
router.post("/:id/cart", async (req, res) => {
  try {
    const { product, quantity = 1 } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    // if same product exists, increment quantity
    const existingIndex = user.cart.findIndex(c => c.product === product);
    if (existingIndex > -1) {
      user.cart[existingIndex].quantity += quantity;
    } else {
      user.cart.push({ product, quantity });
    }

    await user.save();
    res.json({ message: "Added to cart", cart: user.cart });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/:id/cart", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("cart");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ cart: user.cart });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id/cart/:cartId", async (req, res) => {
  try {
    const { id, cartId } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.cart = user.cart.filter(c => c._id.toString() !== cartId);
    await user.save();
    res.json({ message: "Removed from cart", cart: user.cart });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;


