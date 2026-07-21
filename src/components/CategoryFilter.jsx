import { hapticSelect } from "../lib/telegram";

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="no-scrollbar sticky top-[65px] z-20 -mt-1 overflow-x-auto bg-white/90 px-5 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-md gap-2">
        {categories.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                hapticSelect();
                onChange(cat);
              }}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12px] tracking-wide transition-colors ${
                isActive
                  ? "border-black bg-black text-white"
                  : "border-black/10 bg-white text-neutral-500 active:bg-neutral-100"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
