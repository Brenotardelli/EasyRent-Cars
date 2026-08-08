import { useCarsStore } from "../../../store/carsStore";
import { carCategories } from "../../../types/car.types";

export default function CategoryFilter() {
  const selectedCategory = useCarsStore((state) => state.selectedCategory);
  const setSelectedCategory = useCarsStore((state) => state.setSelectedCategory);

  return (
    <div>
      <label htmlFor="category">Category:</label>
      <select
        name="category"
        id="category"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value as typeof selectedCategory)}
      >
        <option value="All">All</option>
        {carCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
