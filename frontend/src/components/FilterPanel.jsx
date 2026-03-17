import BrandFilter from "./BrandFilter";

export default function FilterPanel({
  brands,
  selectedBrands,
  onBrandChange,
  minPrice,
  maxPrice,
  rating,
  onMinPriceChange,
  onMaxPriceChange,
  onRatingChange
}) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 font-display text-base font-semibold">Filters</h3>

      <div className="mb-4 space-y-2">
        <p className="text-sm font-semibold text-slate-700">Price Range</p>
        <input
          type="number"
          min={0}
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          placeholder="Min price"
        />
        <input
          type="number"
          min={0}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          placeholder="Max price"
        />
      </div>

      <div className="mb-4 space-y-2">
        <p className="text-sm font-semibold text-slate-700">Minimum Rating</p>
        <select
          value={rating}
          onChange={(e) => onRatingChange(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
        >
          <option value="0">All ratings</option>
          <option value="3">3+ stars</option>
          <option value="4">4+ stars</option>
          <option value="4.5">4.5+ stars</option>
        </select>
      </div>

      <BrandFilter brands={brands} selected={selectedBrands} onChange={onBrandChange} />
    </aside>
  );
}
