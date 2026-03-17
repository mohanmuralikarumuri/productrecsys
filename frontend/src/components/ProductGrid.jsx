import ProductCard from "./ProductCard";

export default function ProductGrid({ products, wishlistIds, onAddToCart, onToggleWishlist, onBuyNow }) {
  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        No products found for this filter. Try broadening your search.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inWishlist={wishlistIds.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          onBuyNow={onBuyNow}
        />
      ))}
    </div>
  );
}
