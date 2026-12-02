const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// --- MODELS ---
const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  stock: Number,
  image: String,
  category: String,
});
const Product = mongoose.model("Product", productSchema);

const orderSchema = new mongoose.Schema({
  orderId: String,
  customer: { name: String, phone: String, address: String },
  items: [{ productId: String, name: String, price: Number, qty: Number }],
  total: Number,
  paymentMethod: String,
  paymentStatus: { type: String, default: "pending" },
}, { timestamps: true });
const Order = mongoose.model("Order", orderSchema);

// --- API ROUTES ---
app.post("/api/orders", async (req, res) => {
  try {
    const { customer, items, total, paymentMethod } = req.body;
    const orderId = "NG-" + Date.now();
    
    // Simpan order ke database
    const order = await Order.create({
      orderId, customer, items, total, paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "cod" : "pending",
    });

    // (Jika ingin Midtrans, kodenya diletakkan di sini)
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/orders", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

// Koneksi MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));