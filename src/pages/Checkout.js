import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();

  const directItem = state?.directItem;
  const items = directItem
    ? [{ ...directItem, _id: directItem._id, productId: directItem._id }]
    : cart.map((i) => ({ ...i, productId: i._id }));

  const total = directItem ? directItem.price * directItem.qty : cartTotal;

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [payment, setPayment] = useState("COD");
  const [loading, setLoading] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <p className="text-gray-500 mb-4">Tidak ada produk untuk di-checkout.</p>
        <button onClick={() => navigate("/products")} className="btn-primary">
          Lihat Produk
        </button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      alert("Lengkapi data pengiriman terlebih dahulu!");
      return;
    }
    setLoading(true);
    try {
      // URL DIUBAH MENJADI /api/orders
      const res = await axios.post("/api/orders", {
        customer: form,
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          price: i.price,
          qty: i.qty,
        })),
        total,
        paymentMethod: payment,
      });

      if (payment !== "COD") {
        window.location.href = res.data.redirectUrl;
        return;
      }

      if (!directItem) clearCart();
      navigate("/success", { state: { order: res.data.order } });
    } catch (err) {
      alert("Gagal memproses pesanan: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-xl mb-4">Data Pengiriman</h2>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Nama Lengkap"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full border border-gray-300 px-4 py-3 rounded-xl outline-none focus:border-gold"
              />
              <input
                type="tel"
                placeholder="No. WhatsApp"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="w-full border border-gray-300 px-4 py-3 rounded-xl outline-none focus:border-gold"
              />
              <textarea
                placeholder="Alamat Lengkap"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
                rows={4}
                className="w-full border border-gray-300 px-4 py-3 rounded-xl outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-xl mb-4">Metode Pembayaran</h2>
            <div className="space-y-3">
              {[
                { id: "COD", label: "COD (Bayar di Tempat)" },
                { id: "OVO", label: "OVO / E-Wallet" },
                { id: "BANK", label: "Transfer Bank" },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition ${
                    payment === opt.id
                      ? "border-gold bg-cream"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.id}
                    checked={payment === opt.id}
                    onChange={() => setPayment(opt.id)}
                    className="mt-1 accent-gold"
                  />
                  <div>
                    <p className="font-medium">{opt.label}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24">
          <h2 className="font-display text-xl mb-4">Ringkasan Pesanan</h2>
          <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
            {items.map((i) => (
              <div key={i.productId} className="flex justify-between text-sm">
                <span className="flex-1 pr-2">
                  {i.name} × {i.qty}
                </span>
                <span className="font-medium whitespace-nowrap">
                  Rp {(i.price * i.qty).toLocaleString("id-ID")}
                </span>
              </div>
            ))}
          </div>
          <hr className="my-4" />
          <div className="flex justify-between font-semibold text-lg mb-6">
            <span>Total</span>
            <span className="text-gold">Rp {total.toLocaleString("id-ID")}</span>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? "Memproses..." : "Buat Pesanan"}
          </button>
        </div>
      </form>
    </div>
  );
}