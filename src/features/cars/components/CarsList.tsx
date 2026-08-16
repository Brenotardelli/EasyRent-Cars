import { useLocation } from "react-router";
import { useFilteredCars } from "../hooks/useFilteredCars";
import CarCard from "./CarCard";
import CategoryFilter from "./CategoryFilter";

export default function CarsList() {
  const { filteredCars, isLoading, isError } = useFilteredCars();
  const { search } = useLocation();

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (isError) {
    return <p>Error loading cars.</p>;
  }
  return (
    <div>
      <CategoryFilter />
      <h1>Cars</h1>
      <div>
        {filteredCars.length === 0 && <p>No cars found for the selected category.</p>}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} queryURL={search} />
          ))}
        </ul>
      </div>
    </div>
  );
}
