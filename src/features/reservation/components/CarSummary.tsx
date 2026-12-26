import type { Car } from "../../../types/car.types";
import CarDetails from "../../cars/components/CarDetails";
import type { SearchValues } from "../../search/schemas/searchSchema";
import ReservationDetails from "./ReservationDetails";
export default function CarSummary({
  car,
  dates,
  showDetails = false,
}: {
  car: Car;
  dates: SearchValues;
  showDetails?: boolean;
}) {
  return (
    <section className="panel">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-bold">{car.model}</h2>
        {showDetails && (
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-900">
            {car.category}
          </span>
        )}
      </div>
      <img
        className="mx-auto h-40 w-full object-contain"
        src={car.image}
        alt=""
      />
      {showDetails && (
        <>
          <CarDetails car={car} />
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {car.description}
          </p>
        </>
      )}
      <ReservationDetails dates={dates} price={car.price} />
    </section>
  );
}
