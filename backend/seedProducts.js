const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load env variables
dotenv.config();

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected for seeding"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  description: String,
});

const Product = mongoose.model("Product", productSchema);

// Sample Products
const products = [
  {
    name: "iPhone 15 Pro",
    price: 120000,
    image: "https://via.placeholder.com/200x200?text=iPhone+15+Pro",
    description: "Latest Apple iPhone 15 Pro with A17 chip and advanced camera",
  },
  {
    name: "Samsung Galaxy S24",
    price: 95000,
    image: "https://via.placeholder.com/200x200?text=Samsung+S24",
    description: "Samsung flagship with AI features and AMOLED display",
  },
  {
    name: "Sony Headphones",
    price: 12000,
    image: "https://via.placeholder.com/200x200?text=Sony+Headphones",
    description: "Noise cancelling wireless headphones with high quality sound",
  },
  {
    name: "HP Laptop",
    price: 55000,
    image: "https://via.placeholder.com/200x200?text=HP+Laptop",
    description: "14-inch laptop with Intel i5 processor and 8GB RAM",
  },
];

// Insert products into DB
const seedData = async () => {
  try {
    await Product.deleteMany(); // clear old data
    await Product.insertMany(products);
    console.log("🌱 Data seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedData();

