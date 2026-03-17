import { useMemo, useState } from "react";
import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton";
import { discountedPrice, formatCurrency } from "../utils/formatters";

export default function AddressPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { shop } = useOutletContext();
  const [form, setForm] = useState({
    fullName: "",
    mobileNumber: "",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: ""
  });

  const buyNowProduct = location.state?.buyNowProduct;

  const checkoutItems = useMemo(() => {
    if (buyNowProduct) {
      return [{ product: buyNowProduct, quantity: 1 }];
    }
    return shop.cart;
  }, [buyNowProduct, shop.cart]);

  const total = useMemo(
    () =>
      checkoutItems.reduce(
        (sum, item) => sum + discountedPrice(item.product.price, item.product.discountPercentage) * item.quantity,
        0
      ),
    [checkoutItems]
  );

  const goToPayment = (e) => {
    e.preventDefault();
    navigate("/payment", { state: { address: form, items: checkoutItems, totalAmount: total } });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
      <section className="space-y-4">
        <BackButton />
        <h1 className="font-display text-2xl font-bold text-slate-900">Delivery Address</h1>

        <form onSubmit={goToPayment} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <input
            placeholder="Enter Full Name"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            required
          />
          <input
            placeholder="Enter Mobile Number"
            value={form.mobileNumber}
            onChange={(e) => setForm((prev) => ({ ...prev, mobileNumber: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            required
          />
          <input
            placeholder="Enter Street Address"
            value={form.streetAddress}
            onChange={(e) => setForm((prev) => ({ ...prev, streetAddress: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            required
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              placeholder="Enter City"
              value={form.city}
              onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
              className="w-full rounded-lg border border-slate-200 px-3 py-2"
              required
            />
            <input
              placeholder="Enter State"
              value={form.state}
              onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value }))}
              className="w-full rounded-lg border border-slate-200 px-3 py-2"
              required
            />
          </div>
          <input
            placeholder="Enter Postal Code"
            value={form.postalCode}
            onChange={(e) => setForm((prev) => ({ ...prev, postalCode: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            required
          />

          <button type="submit" className="w-full rounded-lg bg-sky-500 py-3 text-sm font-semibold text-white">
            Continue to Payment
          </button>
        </form>
      </section>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="font-display text-lg font-bold text-slate-900">Order Preview</h2>
        <div className="mt-3 space-y-2">
          {checkoutItems.map((item) => (
            <div key={`${item.product.id}-${item.quantity}`} className="flex items-center justify-between text-sm">
              <span className="line-clamp-1 max-w-[70%]">{item.product.name} x {item.quantity}</span>
              <span>{formatCurrency(discountedPrice(item.product.price, item.product.discountPercentage) * item.quantity)}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 border-t pt-3 text-lg font-extrabold text-slate-900">{formatCurrency(total)}</p>
      </aside>
    </div>
  );
}
