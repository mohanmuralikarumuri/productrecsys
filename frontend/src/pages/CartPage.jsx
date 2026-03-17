import { useMemo } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton";
import CartItem from "../components/CartItem";
import { discountedPrice, formatCurrency } from "../utils/formatters";

export default function CartPage() {
  const navigate = useNavigate();
  const { shop } = useOutletContext();

  const summary = useMemo(() => {
    const itemTotal = shop.cart.reduce(
      (sum, item) => sum + discountedPrice(item.product.price, item.product.discountPercentage) * item.quantity,
      0
    );
    const discount = Math.round(itemTotal * 0.08);
    const delivery = itemTotal > 1000 ? 0 : 99;
    return {
      itemTotal,
      discount,
      delivery,
      grandTotal: itemTotal - discount + delivery
    };
  }, [shop.cart]);

  return (
    <div className="space-y-5">
      <BackButton />
      <h1 className="font-display text-2xl font-bold text-slate-900">Shopping Cart</h1>

      {!shop.cart.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-slate-600">Your cart is empty.</p>
          <Link to="/home" className="mt-4 inline-block rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-3">
            {shop.cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdate={(current, quantity) => shop.updateProductQuantity(current.id, quantity)}
                onRemove={(current) => shop.removeProductFromCart(current.id)}
              />
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="font-display text-lg font-bold">Price Summary</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <p className="flex justify-between"><span>Items total</span><span>{formatCurrency(summary.itemTotal)}</span></p>
              <p className="flex justify-between text-emerald-600"><span>Discount</span><span>- {formatCurrency(summary.discount)}</span></p>
              <p className="flex justify-between"><span>Delivery</span><span>{summary.delivery ? formatCurrency(summary.delivery) : "Free"}</span></p>
            </div>
            <p className="mt-3 border-t pt-3 text-lg font-extrabold text-slate-900">{formatCurrency(summary.grandTotal)}</p>

            <button
              type="button"
              onClick={() => navigate("/address")}
              className="mt-4 w-full rounded-lg bg-sky-500 py-3 text-sm font-semibold text-white"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
