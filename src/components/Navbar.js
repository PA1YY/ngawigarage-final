import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${search}`);
  };

  return (
    <header className="bg-ink text-cream sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="font-display text-2xl tracking-wide">
          Ngawi<span className="text-gold">Garage</span>
        </Link>
        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:flex">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari sparepart Vario 125..."
            className="w-full px-4 py-2 rounded-l-full text-ink outline-none text-sm"
          />
          <button className="bg-gold text-ink px-5 rounded-r-full hover:bg-yellow-600 transition text-sm font-medium">
            Cari
          </button>
        </form>
        <nav className="flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <Link to="/products" className="hover:text-gold transition">Produk</Link>
          <Link to="/cart" className="relative hover:text-gold transition">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-gold text-ink text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}