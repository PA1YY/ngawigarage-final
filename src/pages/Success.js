import { useState } from "react";
import { useLocation, Link } from "react-router-dom";

export default function Success() {
  const { state } = useLocation();
  const order = state?.order;
  const [copied, setCopied] = useState(false);

  // Fungsi untuk menyalin alamat pembeli
  const copyAddress = () => {
    if (!order || !order.customer || !order.customer.address) return;
    
    navigator.clipboard.writeText(order.customer.address)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000); // Teks "Tersalin" hilang setelah 3 detik
      })
      .catch((err) => {
        alert("Gagal menyalin alamat: " + err);
      });
  };

  // Fungsi membuat pesan otomatis ke WhatsApp
  const getWhatsAppLink = () => {
    const adminPhone = "6281330945804";
    
    if (!order) {
      return `https://wa.me/${adminPhone}?text=Halo%20NgawiGarage,%20saya%20ingin%20bertanya%20tentang%20produk.`;
    }

    const itemsList = order.items
      .map((item) => `- ${item.name} (${item.qty}x)`)
      .join("\n");

    const message = `Halo Admin NgawiGarage, saya ingin konfirmasi pesanan saya:\n\n*No. Pesanan:* ${order.orderId}\n*Nama:* ${order.customer.name}\n*No. HP:* ${order.customer.phone}\n*Alamat:* ${order.customer.address}\n\n*Detail Pesanan:*\n${itemsList}\n\n*Total Pembayaran:* Rp ${order.total.toLocaleString("id-ID")}\n*Metode Bayar:* ${order.paymentMethod}\n\nMohon segera diproses ya. Terima kasih!`;

    return `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <div className="text-7xl mb-6 text-green-500">✅</div>
      <h1 className="font-display text-4xl mb-4">Pesanan Berhasil!</h1>
      <p className="text-gray-600 mb-8">
        Terima kasih telah berbelanja di NgawiGarage. Kami akan segera menghubungi Anda via WhatsApp.
      </p>

      {order && (
        <div className="bg-white rounded-2xl p-6 shadow-sm text-left mb-8">
          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-500">No. Pesanan</span>
            <span className="font-mono font-semibold">{order.orderId}</span>
          </div>
          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-500">Nama</span>
            <span>{order.customer.name}</span>
          </div>
          
          {/* BAGIAN ALAMAT DENGAN TOMBOL SALIN */}
          <div className="flex flex-col mb-4 text-sm bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span className="text-gray-500 mb-1">Alamat Pengiriman:</span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="flex-1 text-gray-800 font-medium">{order.customer.address}</p>
              
              <button 
                onClick={copyAddress}
                className={`text-xs px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  copied 
                    ? "bg-green-100 text-green-700 border border-green-200" 
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {copied ? "✓ Alamat Tersalin" : "Salin Alamat"}
              </button>
            </div>
            <span className="text-[10px] text-gray-400 mt-2">
              *Klik "Salin Alamat" lalu paste ke Google Maps untuk melihat rute pengiriman.
            </span>
          </div>

          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-500">Metode Bayar</span>
            <span>{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-500">Total</span>
            <span className="font-semibold text-gold">
              Rp {order.total.toLocaleString("id-ID")}
            </span>
          </div>
          {order.paymentMethod === "COD" && (
            <p className="mt-4 text-xs text-gray-500 bg-cream p-3 rounded-lg">
              Silakan siapkan uang tunai sejumlah total saat kurir tiba. Tim kami akan konfirmasi via WhatsApp.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className="btn-outline">Kembali ke Home</Link>
        
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="btn-primary inline-block"
        >
          Hubungi via WhatsApp
        </a>
      </div>
    </div>
  );
}