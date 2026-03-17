import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton";
import RecommendationSection from "../components/RecommendationSection";
import { placeOrder } from "../services/orderService";
import { confirmPayment, initiatePayment } from "../services/paymentService";
import { getCheckoutSuggestions } from "../services/recommendationService";
import { formatCurrency } from "../utils/formatters";

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { shop } = useOutletContext();
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  const address = location.state?.address;
  const items = location.state?.items || [];
  const totalAmount = location.state?.totalAmount || 0;

  useEffect(() => {
    if (!items.length) return;
    const load = async () => {
      try {
        const data = await getCheckoutSuggestions({
          productIds: items.map((item) => item.product.id)
        });
        setRecommendations(data);
      } catch {
        setRecommendations([]);
      }
    };
    load();
  }, [items]);

  if (!address || !items.length) {
    return (
      <div className="space-y-4">
        <BackButton />
        <p className="text-sm text-slate-500">Checkout information missing. Please add address first.</p>
      </div>
    );
  }

  const handlePay = async () => {
    setLoading(true);
    try {
      const payment = await initiatePayment({
        amount: totalAmount,
        method: "UPI",
        provider: "RAZORPAY"
      });

      const order = await placeOrder({
        address,
        totalAmount,
        paymentTransactionId: payment.transactionId,
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          priceAtPurchase: item.product.price
        }))
      });

      await confirmPayment({
        transactionId: payment.transactionId,
        orderId: order.id,
        status: "SUCCESS"
      });

      await shop.refreshCart();
      navigate("/order-confirmation", { state: { order } });
    } catch {
      setLoading(false);
      alert("Payment failed. Please try again.");
      return;
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <BackButton />
      <h1 className="font-display text-2xl font-bold text-slate-900">UPI Payment</h1>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-800">Payment Gateway: Razorpay (UPI)</h2>
        <p className="mt-1 text-sm text-slate-500">Pay securely using any UPI app. Total payable amount:</p>
        <p className="mt-3 text-3xl font-extrabold text-slate-900">{formatCurrency(totalAmount)}</p>
        <button
          type="button"
          onClick={handlePay}
          className="mt-5 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-white"
          disabled={loading}
        >
          {loading ? "Processing Payment..." : "Pay with UPI"}
        </button>
      </section>

      <RecommendationSection
        title="Frequently Bought Together"
        products={recommendations}
        wishlistIds={shop.wishlistIds}
        onAddToCart={shop.addProductToCart}
        onToggleWishlist={shop.toggleProductWishlist}
        onBuyNow={(product) => navigate("/address", { state: { buyNowProduct: product } })}
      />
    </div>
  );
}
