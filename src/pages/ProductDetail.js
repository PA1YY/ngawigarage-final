import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { dummyProducts } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const product = dummyProducts.find((p) => p._id === id);

  if (!product) return <p className="text-center py-20">Produk tidak ditemukan.</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
      <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-sm">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div>
        <p className="text-gold tracking-widest text-xs uppercase mb-2">{product.category}</p>
        <h1 className="font-display text-3xl md:text-4xl mb-4">{product.name}</h1>
        <p className="font-display text-3xl mb-6">Rp {product.price.toLocaleString("id-ID")}</p>
        <p className="text-gray-600 mb-6">{product.description}</p>
        <div className="flex items-center gap-4 mb-6">
          <span>Jumlah:</span>
          <div className="flex items-center border rounded-full">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2">−</button>
            <span className="px-4">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-4 py-2">+</button>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => { addToCart(product, qty); alert("Masuk keranjang!"); }} className="btn-outline flex-1">+ Keranjang</button>
          <button onClick={() => navigate("/checkout", { state: { directItem: { ...product, qty } } })} className="btn-primary flex-1">Beli Sekarang</button>
        </div>
      </div>
    </div>
  );
}