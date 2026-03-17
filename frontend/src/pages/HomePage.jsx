import { useEffect, useMemo, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton";
import CategorySidebar from "../components/CategorySidebar";
import FilterPanel from "../components/FilterPanel";
import ProductGrid from "../components/ProductGrid";
import RecommendationSection from "../components/RecommendationSection";
import useDebounce from "../hooks/useDebounce";
import { getProducts } from "../services/productService";

export default function HomePage() {
  const navigate = useNavigate();
  const { shop, searchText } = useOutletContext();
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("0");
  const [loading, setLoading] = useState(false);

  const debouncedSearch = useDebounce(searchText, 300);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getProducts({
          search: debouncedSearch,
          category: activeCategory,
          minPrice: minPrice || undefined,
          maxPrice: maxPrice || undefined,
          minRating: rating,
          brands: selectedBrands.join(",")
        });
        setProducts(data);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [debouncedSearch, activeCategory, selectedBrands, minPrice, maxPrice, rating]);

  const trending = useMemo(() => products.slice(0, 8), [products]);
  const popular = useMemo(() => products.slice(8, 16), [products]);
  const recommended = useMemo(() => products.slice(16, 24), [products]);

  const handleBuyNow = (product) => {
    navigate("/address", { state: { buyNowProduct: product } });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <BackButton />
        <h1 className="font-display text-xl font-bold text-slate-900 md:text-2xl">Smart Shopping Home</h1>
      </div>

      <section className="grid gap-4 rounded-3xl bg-gradient-to-r from-sky-600 to-cyan-500 p-6 text-white md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-sky-100">Trending Deals</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Explore thousands of curated products</h2>
          <p className="mt-2 max-w-2xl text-sm text-sky-100">
            Discover premium and affordable products from trusted brands with instant search, smart filters,
            and recommendations.
          </p>
        </div>
        <div className="rounded-2xl bg-white/20 p-4 backdrop-blur">
          <p className="text-sm font-semibold">Live Marketplace Stats</p>
          <p className="mt-3 text-3xl font-extrabold">{products.length || 300}+</p>
          <p className="text-sm text-sky-100">Products available now</p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[250px_280px_1fr]">
        <CategorySidebar categories={shop.categories} activeCategory={activeCategory} onSelect={setActiveCategory} />

        <FilterPanel
          brands={shop.brands}
          selectedBrands={selectedBrands}
          onBrandChange={setSelectedBrands}
          minPrice={minPrice}
          maxPrice={maxPrice}
          rating={rating}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onRatingChange={setRating}
        />

        <div className="space-y-6">
          {loading ? <p className="text-sm text-slate-500">Loading products...</p> : null}

          <RecommendationSection
            title="Trending Products"
            products={trending}
            wishlistIds={shop.wishlistIds}
            onAddToCart={shop.addProductToCart}
            onToggleWishlist={shop.toggleProductWishlist}
            onBuyNow={handleBuyNow}
          />

          <RecommendationSection
            title="Popular Products"
            products={popular}
            wishlistIds={shop.wishlistIds}
            onAddToCart={shop.addProductToCart}
            onToggleWishlist={shop.toggleProductWishlist}
            onBuyNow={handleBuyNow}
          />

          <RecommendationSection
            title="Recommended Products"
            products={recommended}
            wishlistIds={shop.wishlistIds}
            onAddToCart={shop.addProductToCart}
            onToggleWishlist={shop.toggleProductWishlist}
            onBuyNow={handleBuyNow}
          />

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">Category Based Suggestions</h2>
            <ProductGrid
              products={products.slice(0, 12)}
              wishlistIds={shop.wishlistIds}
              onAddToCart={shop.addProductToCart}
              onToggleWishlist={shop.toggleProductWishlist}
              onBuyNow={handleBuyNow}
            />
          </section>
        </div>
      </section>
    </div>
  );
}
