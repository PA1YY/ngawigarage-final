import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { dummyProducts } from "../data/products";

export default function Home() {
  const featured = dummyProducts;

  return (
    <div>
      {/* Hero Section (SUDAH DIPERBARUI) */}
      <section className="bg-ink text-cream py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">
            Sparepart & Aksesoris Motor Matic
          </p>
          <h1 className="font-display text-4xl md:text-6xl leading-tight mb-6">
            Tampilan Maksimal untuk <br />
            <span className="text-gold">Motor Matic</span> Anda
          </h1>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Koleksi sparepart dan aksesoris pilihan dengan kualitas original. Dikirim cepat, dijamin asli.
          </p>
          <Link to="/products" className="btn-primary inline-block">
            Belanja Sekarang →
          </Link>
        </div>
      </section>

      {/* Kategori */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl text-center mb-2">Kategori</h2>
        <p className="text-center text-gray-500 mb-10 text-sm">Pilih sesuai kebutuhan</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Knalpot", "Kaki-kaki", "Body & Cover", "Semua Produk"].map((cat) => (
            <Link
              key={cat}
              to={cat === "Semua Produk" ? "/products" : `/products?search=${cat}`}
              className="bg-white p-6 rounded-2xl text-center hover:bg-ink hover:text-cream transition-all duration-300 shadow-sm flex items-center justify-center"
            >
              <p className="font-medium">{cat}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Produk Unggulan */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="font-display text-3xl text-center mb-2">Produk Unggulan</h2>
        <p className="text-center text-gray-500 mb-10 text-sm">Paling banyak dicari</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}