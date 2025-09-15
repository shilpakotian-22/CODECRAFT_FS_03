// backend/models/User.js
const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  product: { type: String },
  quantity: { type: Number, default: 1 }
}, { timestamps: true });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  address: { type: String, default: "" },
  wishlist: [{ type: String }],     // store product names or product IDs
  cart: [cartItemSchema]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);


