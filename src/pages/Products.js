import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { dummyProducts } from "../data/products";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const q = searchParams.get("search") || "";
  
  const filteredProducts = dummyProducts.filter((p) => 
    p.name.toLowerCase().includes(q.toLowerCase()) || 
    p.category.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">Katalog Produk</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSearchParams(search ? { search } : {}); }} className="flex mb-8 max-w-lg">
        <input 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          placeholder="Cari produk..." 
          className="flex-1 border border-gray-300 px-4 py-3 rounded-l-full outline-none focus:border-gold" 
        />
        <button className="bg-ink text-cream px-6 rounded-r-full hover:bg-gold hover:text-ink transition">Cari</button>
      </form>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  );
}