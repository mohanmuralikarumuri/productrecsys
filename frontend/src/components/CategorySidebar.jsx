export default function CategorySidebar({ categories, activeCategory, onSelect }) {
  return (
    <aside className="scrollbar-thin sticky top-24 max-h-[calc(100vh-6.5rem)] overflow-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <h3 className="px-2 pb-2 font-display text-base font-semibold text-slate-800">Categories</h3>
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => onSelect("")}
          className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
            !activeCategory ? "bg-sky-500 text-white" : "hover:bg-slate-100"
          }`}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => onSelect(category)}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
              activeCategory === category ? "bg-sky-500 text-white" : "hover:bg-slate-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </aside>
  );
}
