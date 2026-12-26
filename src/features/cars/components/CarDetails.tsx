import { UsersRound, Settings2, Fuel } from "lucide-react";
import type { Car } from "../../../types/car.types";
export default function CarDetails({ car }: { car: Car }) {
  return (
    <div className="flex justify-between gap-2 text-xs text-slate-600 sm:text-sm [&>span]:flex [&>span]:items-center [&>span]:gap-1.5">
      <span>
        <UsersRound size={16} />
        {car.category === "Minivan" ? 7 : 5} seats
      </span>
      <span>
        <Settings2 size={16} />
        Automatic
      </span>
      <span>
        <Fuel size={16} />
        Petrol
      </span>
    </div>
  );
}
