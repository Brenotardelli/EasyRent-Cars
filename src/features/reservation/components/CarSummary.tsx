import type { Car } from "../../../types/car.types";
import { formatPrice } from "../../../utils/formatPrice";

export default function CarSummary({ car }: { car: Car }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <img src={car.image} alt={car.model} className="mb-4 h-64 w-full rounded-lg object-cover" />
      <h2 className="text-2xl font-semibold">{car.model}</h2>
      <p className="text-slate-600">{car.category}</p>
      <p className="mt-3">Daily rate: {formatPrice(car.price)}</p>
    </section>
  );
}
