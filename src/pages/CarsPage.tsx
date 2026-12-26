import { useSearchParams } from "react-router-dom";
import CarsList from "../features/cars/components/CarsList";
import { readDates } from "../features/search/schemas/searchSchema";

export default function CarsPage() {
  const [params] = useSearchParams();
  const dates = readDates(params);
  return (
    <div className="wrap pt-10">
      <h1 className="title mb-6">Find your car</h1>
      {!dates && params.size > 0 && (
        <p role="alert" className="mb-4">
          Those dates are invalid or in the past. Please review the suggested
          dates.
        </p>
      )}
      <CarsList key={params.toString()} dates={dates} />
    </div>
  );
}
