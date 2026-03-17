import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { discountedPrice, formatCurrency } from "../utils/formatters";
import RatingStars from "./RatingStars";

export default function ProductCard({ product, inWishlist, onAddToCart, onToggleWishlist, onBuyNow }) {
  const finalPrice = discountedPrice(product.price, product.discountPercentage);

  return (
    <div className="card-fade-in group rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/products/${product.id}`} className="block overflow-hidden rounded-xl bg-slate-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="mt-3 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">{product.brand?.name || product.brandName}</p>
        <Link to={`/products/${product.id}`} className="line-clamp-2 text-sm font-semibold text-slate-800">
          {product.name}
        </Link>
        <RatingStars rating={product.rating || 0} count={product.reviewCount || 0} />

        <div className="flex items-center gap-2">
          <span className="text-lg font-extrabold text-slate-900">{formatCurrency(finalPrice)}</span>
          <span className="text-xs text-slate-400 line-through">{formatCurrency(product.price)}</span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            {product.discountPercentage}% OFF
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="rounded-lg bg-slate-800 px-2 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
        >
          Add to Cart
        </button>

        <button
          type="button"
          onClick={() => onToggleWishlist(product)}
          className={`rounded-lg px-2 py-2 text-xs font-semibold transition ${
            inWishlist ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <span className="inline-flex items-center gap-1">
            <Heart size={14} fill={inWishlist ? "currentColor" : "none"} />
            Wishlist
          </span>
        </button>

        <button
          type="button"
          onClick={() => onBuyNow(product)}
          className="rounded-lg bg-sky-500 px-2 py-2 text-xs font-semibold text-white transition hover:bg-sky-600"
        >
          <span className="inline-flex items-center gap-1">
            <ShoppingBag size={14} />
            Buy Now
          </span>
        </button>
      </div>
    </div>
  );
}
