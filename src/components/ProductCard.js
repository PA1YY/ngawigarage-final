import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
      <Link to={`/product/${product._id}`}>
        <div className="aspect-square overflow-hidden bg-gray-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-medium text-sm line-clamp-2 h-10 hover:text-gold transition">{product.name}</h3>
        </Link>
        <p className="font-display text-lg font-semibold text-ink mt-2">Rp {product.price.toLocaleString("id-ID")}</p>
        <button onClick={() => addToCart(product)} className="w-full mt-3 bg-ink text-cream py-2 rounded-full text-sm hover:bg-gold hover:text-ink transition">+ Keranjang</button>
      </div>
    </div>
  );
}