import { CheckCircle2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import BackButton from "../components/BackButton";
import { formatCurrency, formatDate } from "../utils/formatters";

export default function OrderConfirmationPage() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="space-y-4">
        <BackButton />
        <p className="text-sm text-slate-500">Order details unavailable.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <BackButton />
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <p className="inline-flex items-center gap-2 font-display text-2xl font-bold text-emerald-700">
          <CheckCircle2 size={28} /> Order Confirmed
        </p>
        <p className="mt-2 text-sm text-emerald-700">Your order has been placed successfully.</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p><span className="font-semibold">Order ID:</span> {order.id}</p>
        <p><span className="font-semibold">Order Date:</span> {formatDate(order.createdAt)}</p>
        <p><span className="font-semibold">Status:</span> {order.status}</p>
        <p><span className="font-semibold">Amount Paid:</span> {formatCurrency(order.totalAmount)}</p>
      </section>

      <div className="flex gap-3">
        <Link to={`/orders/${order.id}/tracking`} className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white">
          Track Order
        </Link>
        <Link to="/my-orders" className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white">
          My Orders
        </Link>
      </div>
    </div>
  );
}
