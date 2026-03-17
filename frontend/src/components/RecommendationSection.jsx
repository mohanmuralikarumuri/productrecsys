import ProductGrid from "./ProductGrid";

export default function RecommendationSection({ title, products, wishlistIds, onAddToCart, onToggleWishlist, onBuyNow }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900">{title}</h2>
      <ProductGrid
        products={products}
        wishlistIds={wishlistIds}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        onBuyNow={onBuyNow}
      />
    </section>
  );
}
