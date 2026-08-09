import type { Car } from "../../../types/car.types";
import { formatPrice } from "../../../utils/formatPrice";

type CarCardProps = {
  car: Car;
};

export default function CarCard({ car }: CarCardProps) {
  return (
    <li>
      <img src={car.image} alt={car.model} />
      <p>{car.model}</p>
      <p>{car.category}</p>
      <p>{formatPrice(car.price)}</p>
      <p>{car.isAvailable ? "Available" : "Unavailable"}</p>
    </li>
  );
}
