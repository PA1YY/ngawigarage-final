import { useLocation, Link } from "react-router-dom";

export default function Success() {
  const { state } = useLocation();
  const order = state?.order;

  const getWaLink = () => {
    if (!order) return "https://wa.me/6281330945804";
    const msg = `Halo Admin NgawiGarage, konfirmasi pesanan:\nNo: ${order.orderId}\nNama: ${order.customer.name}\nTotal: Rp ${order.total.toLocaleString("id-ID")}`;
    return `https://wa.me/6281330945804?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="text-center py-20 px-6">
      <div className="text-6xl mb-4">✅</div>
      <h1 className="text-4xl mb-4">Pesanan Berhasil!</h1>
      {order && <p className="mb-8">Terima kasih, {order.customer.name}. No Pesanan: {order.orderId}</p>}
      <div className="flex gap-4 justify-center">
        <Link to="/" className="btn-outline">Home</Link>
        <a href={getWaLink()} target="_blank" rel="noreferrer" className="btn-primary">Konfirmasi WA</a>
      </div>
    </div>
  );
}