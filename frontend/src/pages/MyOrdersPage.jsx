import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import BackButton from "../components/BackButton";
import OrderTracker from "../components/OrderTracker";
import { getMyOrders } from "../services/orderService";
import { formatCurrency, formatDate } from "../utils/formatters";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch {
        setOrders([]);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-5">
      <BackButton />
      <h1 className="font-display text-2xl font-bold text-slate-900">My Orders</h1>

      {!orders.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-slate-600">You have not placed any orders yet.</p>
          <Link to="/home" className="mt-4 inline-block rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Order #{order.id}</p>
                  <p className="text-xs text-slate-500">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{formatCurrency(order.totalAmount)}</p>
                  <p className="text-xs text-slate-500">{order.status}</p>
                </div>
              </div>

              <OrderTracker currentStatus={order.status} />

              <Link
                to={`/orders/${order.id}/tracking`}
                className="inline-block rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white"
              >
                View Tracking Details
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
