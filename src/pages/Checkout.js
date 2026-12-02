import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const directItem = state?.directItem;
  const items = directItem ? [{ ...directItem, productId: directItem._id }] : cart.map((i) => ({ ...i, productId: i._id }));
  const total = directItem ? directItem.price * directItem.qty : cartTotal;
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [payment, setPayment] = useState("COD");
  const [loading, setLoading] = useState(false);

  if (items.length === 0) return <div className="text-center py-20 text-gray-500">Tidak ada produk.</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/orders", {
        customer: form,
        items: items.map((i) => ({ productId: i.productId, name: i.name, price: i.price, qty: i.qty })),
        total, paymentMethod: payment,
      });
      if (!directItem) clearCart();
      navigate("/success", { state: { order: res.data.order } });
    } catch (err) {
      alert("Gagal: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm space-y-3">
            <h2 className="text-xl mb-4">Data Pengiriman</h2>
            <input type="text" placeholder="Nama Lengkap" required className="w-full border p-3 rounded-xl" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type="tel" placeholder="No. WhatsApp" required className="w-full border p-3 rounded-xl" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <textarea placeholder="Alamat Lengkap" required rows="3" className="w-full border p-3 rounded-xl" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl mb-4">Metode Pembayaran</h2>
            {["COD", "OVO", "BANK"].map((method) => (
              <label key={method} className="flex items-center gap-3 p-3 border rounded-xl mb-2 cursor-pointer">
                <input type="radio" name="payment" value={method} checked={payment === method} onChange={() => setPayment(method)} /> {method}
              </label>
            ))}
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm h-fit">
          <h2 className="text-xl mb-4">Total</h2>
          <p className="text-2xl font-semibold text-gold mb-6">Rp {total.toLocaleString("id-ID")}</p>
          <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? "Memproses..." : "Buat Pesanan"}</button>
        </div>
      </form>
    </div>
  );
}