export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-2xl mb-3">Ngawi<span className="text-gold">Garage</span></h3>
          <p className="text-sm text-gray-400">Sparepart original & berkualitas khusus Vario 125 KZR.</p>
        </div>
        <div>
          <h4 className="text-gold font-semibold mb-3">Kontak</h4>
          <ul className="text-sm space-y-2 text-gray-300">
            <li><a href="https://wa.me/6281330945804" target="_blank" rel="noreferrer" className="hover:text-gold">📱 WhatsApp: 0813-3094-5804</a></li>
            <li><a href="https://instagram.com/ngawi_garage" target="_blank" rel="noreferrer" className="hover:text-gold">📷 Instagram: @ngawi_garage</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold font-semibold mb-3">Pembayaran</h4>
          <p className="text-sm text-gray-300">OVO • Transfer Bank • COD</p>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 py-4 border-t border-gray-800">© {new Date().getFullYear()} NgawiGarage.</div>
    </footer>
  );
}