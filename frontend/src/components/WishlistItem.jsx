import { ShoppingCart, Trash2 } from "lucide-react";
import { discountedPrice, formatCurrency } from "../utils/formatters";

export default function WishlistItem({ item, onAddToCart, onRemove }) {
  const price = discountedPrice(item.product.price, item.product.discountPercentage);

  return (
    <article className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[110px_1fr_auto]">
      <img src={item.product.imageUrl} alt={item.product.name} className="h-28 w-28 rounded-xl object-cover" />

      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase text-sky-600">{item.product.brand?.name || item.product.brandName}</p>
        <p className="text-base font-semibold text-slate-800">{item.product.name}</p>
        <p className="text-sm text-slate-500">{formatCurrency(price)}</p>
      </div>

      <div className="flex flex-col items-start gap-2 md:items-end">
        <button
          type="button"
          onClick={() => onAddToCart(item)}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-white"
        >
          <ShoppingCart size={14} /> Add to Cart
        </button>
        <button type="button" onClick={() => onRemove(item)} className="inline-flex items-center gap-1 text-sm text-rose-600">
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </article>
  );
}
