import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return <div className="text-center py-20"><h1 className="text-3xl mb-4">Keranjang Kosong</h1><Link to="/products" className="btn-primary">Lihat Produk</Link></div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        {cart.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded-2xl flex gap-4 shadow-sm">
            <img src={item.image} className="w-24 h-24 object-cover rounded-xl" alt="" />
            <div className="flex-1">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-gold font-semibold">Rp {item.price.toLocaleString("id-ID")}</p>
              <div className="flex items-center gap-3 mt-2">
                <button onClick={() => updateQty(item._id, item.qty - 1)} className="border px-3 rounded-full">−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item._id, item.qty + 1)} className="border px-3 rounded-full">+</button>
                <button onClick={() => removeFromCart(item._id)} className="text-red-500 text-sm ml-4">Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white p-6 rounded-2xl h-fit shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Ringkasan</h2>
        <div className="flex justify-between mb-6"><span>Total</span><span className="font-semibold text-gold">Rp {cartTotal.toLocaleString("id-ID")}</span></div>
        <button onClick={() => navigate("/checkout")} className="btn-primary w-full">Checkout →</button>
      </div>
    </div>
  );
}