import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("Mongo Error:", err));

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  address: String,
  wishlist: [String],
  cart: [{ product: String, price: Number, quantity: Number }]
});

const User = mongoose.model("User", userSchema);

// Register
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let user = new User({ name, email, password, wishlist: [], cart: [] });
    await user.save();
    res.json({ message: "Registered successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  res.json({ message: "Login successful", user });
});

// Save Address
app.post("/save-address", async (req, res) => {
  const { email, address } = req.body;
  const user = await User.findOneAndUpdate({ email }, { address }, { new: true });
  res.json(user);
});

// Add to Wishlist
app.post("/add-to-wishlist", async (req, res) => {
  const { email, product } = req.body;
  const user = await User.findOneAndUpdate(
    { email },
    { $addToSet: { wishlist: product } },
    { new: true }
  );
  res.json(user);
});

// Add to Cart
app.post("/add-to-cart", async (req, res) => {
  const { email, product, price } = req.body;
  const user = await User.findOne({ email });
  let found = user.cart.find(c => c.product === product);
  if (found) {
    found.quantity++;
  } else {
    user.cart.push({ product, price, quantity: 1 });
  }
  await user.save();
  res.json(user);
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
