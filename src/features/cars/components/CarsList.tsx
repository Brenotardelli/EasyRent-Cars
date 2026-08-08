import { useFilteredCars } from "../hooks/useFilteredCars";
import CategoryFilter from "./CategoryFilter";

export default function CarsList() {
  const { filteredCars, isLoading, isError } = useFilteredCars();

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
      {filteredCars.length === 0 && <p>No cars found for the selected category.</p>}
      <ul>
        {filteredCars.map((car) => (
          <li key={car.id}>
            <p>{car.model}</p>
            <img src={car.image} alt={car.model} />
          </li>
        ))}
      </ul>
    </div>
  );
}
