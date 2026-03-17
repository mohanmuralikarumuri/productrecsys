import { Minus, Plus, Trash2 } from "lucide-react";
import { discountedPrice, formatCurrency } from "../utils/formatters";

export default function CartItem({ item, onUpdate, onRemove }) {
  const price = discountedPrice(item.product.price, item.product.discountPercentage);

  return (
    <article className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[110px_1fr_auto]">
      <img src={item.product.imageUrl} alt={item.product.name} className="h-28 w-28 rounded-xl object-cover" />

      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase text-sky-600">{item.product.brand?.name || item.product.brandName}</p>
        <p className="text-base font-semibold text-slate-800">{item.product.name}</p>
        <p className="text-sm text-slate-500">{formatCurrency(price)} each</p>
      </div>

      <div className="flex flex-col items-start gap-2 md:items-end">
        <p className="text-lg font-extrabold text-slate-900">{formatCurrency(price * item.quantity)}</p>
        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 p-1">
          <button type="button" onClick={() => onUpdate(item, Math.max(1, item.quantity - 1))} className="rounded p-1 hover:bg-slate-100">
            <Minus size={14} />
          </button>
          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
          <button type="button" onClick={() => onUpdate(item, item.quantity + 1)} className="rounded p-1 hover:bg-slate-100">
            <Plus size={14} />
          </button>
        </div>
        <button type="button" onClick={() => onRemove(item)} className="inline-flex items-center gap-1 text-sm text-rose-600">
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </article>
  );
}
