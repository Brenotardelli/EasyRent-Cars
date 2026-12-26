import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Car } from "../../../types/car.types";
import { formatPrice } from "../../../utils/formatPrice";
import CarDetails from "./CarDetails";

export default function CarCard({
  car,
  query,
  days,
}: {
  car: Car;
  query: string;
  days: number;
}) {
  return (
    <li className="group relative rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg xl:p-6">
      <p className="text-sm text-slate-500">{car.category}</p>
      <h3 className="mt-1 text-xl font-bold tracking-tight">{car.model}</h3>
      <img
        src={car.image}
        alt=""
        loading="lazy"
        className="my-3 h-40 w-full object-contain motion-safe:transition-transform group-hover:scale-105"
      />
      <CarDetails car={car} />
      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-5">
        <div>
          <span className="text-2xl font-bold tracking-tight">
            {formatPrice(car.price)}
          </span>
          <span className="text-sm text-slate-500"> / day</span>
          {days > 0 && (
            <p className="text-sm text-slate-600">
              {formatPrice(days * car.price)} total
            </p>
          )}
        </div>
        <Link
          className="flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2.5 text-sm font-semibold after:absolute after:inset-0 after:rounded-2xl group-hover:bg-accent"
          to={`/cars/${car.id}/reserve?${query}`}
          aria-label={`Reserve ${car.model}`}
        >
          Reserve <ArrowUpRight size={17} />
        </Link>
      </div>
    </li>
  );
}
