import { useCarsStore } from "../../../store/carsStore";
import { useCarsQuery } from "./useCarsQuery";

export function useFilteredCars() {
  const { data, isLoading, isError } = useCarsQuery();
  const selectedCategory = useCarsStore((state) => state.selectedCategory);

  if (isLoading || isError) {
    return {
      filteredCars: [],
      isLoading,
      isError,
    };
  }

  const filteredCars = (data ?? []).filter((car) => selectedCategory === "All" || car.category === selectedCategory);

  return {
    filteredCars,
    isLoading,
    isError,
  };
}
