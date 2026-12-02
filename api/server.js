const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const midtransClient = require("midtrans-client");
require("dotenv").config({ path: "../../.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- KONEKSI DATABASE AMAN UNTUK VERCEL ---
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  try {
    // Timeout diperpanjang sedikit agar Atlas punya waktu merespon
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000, 
    });
    isConnected = true;
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.log("❌ DB Error:", err.message);
  }
};

// Pastikan database terhubung sebelum memproses request apa pun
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
  snapToken: String,
  snapUrl: String,
}, { timestamps: true });
const Order = mongoose.model("Order", orderSchema);

// --- MIDTRANS SETUP ---
const snap = new midtransClient.Snap({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === "true",
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-xxx",
  clientKey: process.env.MIDTRANS_CLIENT_KEY || "SB-Mid-client-xxx",
});

// --- API ROUTES ---

// 1. Buat Pesanan Baru (Checkout)
app.post("/api/orders", async (req, res) => {
  try {
    const { customer, items, total, paymentMethod } = req.body;
    const orderId = "NG-" + Date.now();

    // Simpan pesanan ke database
    const order = await Order.create({
      orderId,
      customer,
      items,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "cod" : "pending",
    });

    // Jika metode pembayaran COD, langsung sukses
    if (paymentMethod === "COD") {
      return res.json({ success: true, order });
    }

    // Jika OVO / BANK, buat transaksi Midtrans
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: total,
      },
      customer_details: {
        first_name: customer.name,
        phone: customer.phone,
      },
      enabled_payments:
        paymentMethod === "OVO" ? ["other_qris", "gopay"] : ["bank_transfer"],
    };

    const transaction = await snap.createTransaction(parameter);
    order.snapToken = transaction.token;
    order.snapUrl = transaction.redirect_url;
    await order.save();

    res.json({
      success: true,
      order,
      redirectUrl: transaction.redirect_url,
    });
  } catch (err) {
    console.error("Checkout Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// 2. Ambil Semua Pesanan (Admin)
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- MENJALANKAN SERVER (Hanya untuk lokal) ---
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

// WAJIB UNTUK VERCEL
module.exports = app;