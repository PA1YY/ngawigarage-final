const { app, Order } = require("../server");

module.exports = async (req, res) => {
  // Setup CORS manual untuk Vercel
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { customer, items, total, paymentMethod } = req.body;
    const orderId = "NG-" + Date.now();

    const order = await Order.create({
      orderId,
      customer,
      items,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "cod" : "pending",
    });

    res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("Checkout Error:", err);
    res.status(500).json({ error: err.message });
  }
};