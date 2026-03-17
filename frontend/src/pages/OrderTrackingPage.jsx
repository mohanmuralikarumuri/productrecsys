import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import OrderTracker from "../components/OrderTracker";
import { trackOrder } from "../services/orderService";

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const [tracking, setTracking] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await trackOrder(orderId);
        setTracking(data);
      } catch {
        setTracking(null);
      }
    };
    load();
  }, [orderId]);

  return (
    <div className="space-y-4">
      <BackButton />
      <h1 className="font-display text-2xl font-bold text-slate-900">Track Order #{orderId}</h1>
      {tracking ? (
        <OrderTracker currentStatus={tracking.currentStatus} />
      ) : (
        <p className="text-sm text-slate-500">Loading tracking details...</p>
      )}
    </div>
  );
}
