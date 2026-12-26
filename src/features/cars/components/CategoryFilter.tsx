import { carCategories, type CarCategory } from "../../../types/car.types";
export type Filter = CarCategory | "All cars";
export default function CategoryFilter({
  value,
  onChange,
}: {
  value: Filter;
  onChange: (category: Filter) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Car category"
      className="flex flex-wrap gap-2"
    >
      {(["All cars", ...carCategories] as const).map((category) => (
        <button
          key={category}
          aria-pressed={value === category}
          onClick={() => onChange(category)}
          className="rounded-full border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white sm:px-5 sm:text-sm"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
