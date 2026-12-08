const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: "../.env" });

const app = express();
app.use(cors());
app.use(express.json());

// --- KONEKSI DATABASE YANG LEBIH KUAT ---
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, 
    });
    isConnected = true;
    console.log("✅ MongoDB Atlas Connected!");
  } catch (err) {
    console.log("❌ DB Error:", err.message);
  }
};

// Paksa tunggu koneksi sebelum memproses request
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// --- MODELS ---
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

    const order = await Order.create({
      orderId, customer, items, total, paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "cod" : "pending",
    });

    res.json({ success: true, order });
  } catch (err) {
    console.error("Checkout Error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/admin/orders", async (req, res) => {
  try {
    const { password } = req.query;
    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: "Akses ditolak!" });
    }
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

module.exports = app;