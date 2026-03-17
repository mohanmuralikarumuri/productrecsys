export default function BrandFilter({ brands, selected, onChange }) {
  const toggleBrand = (brand) => {
    const next = selected.includes(brand)
      ? selected.filter((item) => item !== brand)
      : [...selected, brand];
    onChange(next);
  };

  return (
    <div>
      <h4 className="mb-2 text-sm font-semibold text-slate-700">Brands</h4>
      <div className="grid grid-cols-2 gap-2">
        {brands.map((brand) => (
          <label key={brand} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={selected.includes(brand)}
              onChange={() => toggleBrand(brand)}
              className="h-4 w-4"
            />
            <span className="text-xs">{brand}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
