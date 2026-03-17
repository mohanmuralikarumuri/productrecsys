import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import RatingStars from "../components/RatingStars";
import RecommendationSection from "../components/RecommendationSection";
import { getProductById } from "../services/productService";
import { getRecommendations } from "../services/recommendationService";
import { discountedPrice, formatCurrency } from "../utils/formatters";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { shop } = useOutletContext();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [prod, recs] = await Promise.all([getProductById(id), getRecommendations(id)]);
        setProduct(prod);
        setRecommendations(recs);
      } catch {
        setProduct(null);
        setRecommendations([]);
      }
    };
    load();
  }, [id]);

  if (!product) {
    return (
      <div className="space-y-4">
        <BackButton />
        <p className="text-sm text-slate-500">Loading product...</p>
      </div>
    );
  }

  const finalPrice = discountedPrice(product.price, product.discountPercentage);

  return (
    <div className="space-y-6">
      <BackButton />

      <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-3">
          <img src={product.imageUrl} alt={product.name} className="h-96 w-full rounded-2xl object-cover" />
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((gallery) => (
              <img key={gallery} src={product.imageUrl} alt={`${product.name} ${gallery}`} className="h-24 w-full rounded-xl object-cover" />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">{product.brand?.name || product.brandName}</p>
          <h1 className="font-display text-3xl font-bold text-slate-900">{product.name}</h1>
          <RatingStars rating={product.rating || 0} count={product.reviewCount || 0} />

          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold text-slate-900">{formatCurrency(finalPrice)}</span>
            <span className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</span>
            <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
              {product.discountPercentage}% OFF
            </span>
          </div>

          <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{product.description}</p>

          <div>
            <h2 className="font-semibold text-slate-800">Key Features</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {(product.features || "Premium quality, Durable build, Trusted warranty").split(",").map((feature) => (
                <li key={feature.trim()}>{feature.trim()}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-3 text-sm">
            <p>
              <span className="font-semibold">Stock:</span> {product.stockQuantity > 0 ? "In Stock" : "Out of Stock"}
            </p>
            <p>
              <span className="font-semibold">Delivery:</span> Standard and Express options available.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => shop.addProductToCart(product)}
              className="rounded-lg bg-slate-800 px-3 py-3 text-sm font-semibold text-white"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => shop.toggleProductWishlist(product)}
              className="rounded-lg bg-rose-100 px-3 py-3 text-sm font-semibold text-rose-700"
            >
              Add to Wishlist
            </button>
            <button
              type="button"
              onClick={() => navigate("/address", { state: { buyNowProduct: product } })}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-sky-500 px-3 py-3 text-sm font-semibold text-white"
            >
              <ShoppingBag size={16} /> Buy Now
            </button>
          </div>
        </div>
      </section>

      <RecommendationSection
        title="Customers Also Bought"
        products={recommendations}
        wishlistIds={shop.wishlistIds}
        onAddToCart={shop.addProductToCart}
        onToggleWishlist={shop.toggleProductWishlist}
        onBuyNow={(prod) => navigate("/address", { state: { buyNowProduct: prod } })}
      />
    </div>
  );
}
