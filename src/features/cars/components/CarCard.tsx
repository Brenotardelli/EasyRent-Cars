import { Link } from "react-router";
import type { Car } from "../../../types/car.types";
import { formatPrice } from "../../../utils/formatPrice";

type CarCardProps = {
  car: Car;
  queryURL: string;
};

export default function CarCard({ car, queryURL }: CarCardProps) {
  return (
    <li>
      <img src={car.image} alt={car.model} />
      <p>{car.model}</p>
      <p>{car.category}</p>
      <p>{formatPrice(car.price)}</p>
      <Link to={`/cars/${car.id}/reserve${queryURL}`}>Reserve</Link>
    </li>
  );
}
