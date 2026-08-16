import { differenceInCalendarDays, format, parseISO, startOfDay } from "date-fns";
import { useParams, useSearchParams } from "react-router";
import { useCarById } from "../features/cars/hooks/useCarById";
import { formatPrice } from "../utils/formatPrice";

export default function ReservationPage() {
  const { carId } = useParams<{ carId: string }>();
  const [searchParams] = useSearchParams();
  const { carById, isLoading, isError } = useCarById(carId);

  const checkInParam = searchParams.get("checkIn");
  const checkOutParam = searchParams.get("checkOut");

  const checkInDate = checkInParam ? parseISO(checkInParam) : null;
  const checkOutDate = checkOutParam ? parseISO(checkOutParam) : null;

  const hasValidDates =
    checkInDate !== null &&
    checkOutDate !== null &&
    !Number.isNaN(checkInDate.getTime()) &&
    !Number.isNaN(checkOutDate.getTime()) &&
    startOfDay(checkOutDate) > startOfDay(checkInDate);

  const totalDays = hasValidDates ? differenceInCalendarDays(checkOutDate, checkInDate) : 0;
  const totalPrice = hasValidDates && carById ? totalDays * carById.price : 0;

  if (isLoading) {
    return <div>Loading car details...</div>;
  }

  if (isError) {
    return <div>We could not load the car details. Please try again.</div>;
  }

  if (!carById) {
    return <div>Car not found.</div>;
  }

  return (
    <div>
      <h1>Reserve your car</h1>
      <section>
        <img src={carById.image} alt={carById.model} />
        <h2>{carById.model}</h2>
        <p>{carById.category}</p>
        <p>Daily rate: {formatPrice(carById.price)}</p>

        {hasValidDates ? (
          <div>
            <p>Check-in: {format(checkInDate, "dd/MM/yyyy")}</p>
            <p>Check-out: {format(checkOutDate, "dd/MM/yyyy")}</p>
            <p>Total days: {totalDays}</p>
            <p>Total: {formatPrice(totalPrice)}</p>
          </div>
        ) : (
          <p>Select the check-in and check-out dates to calculate the total.</p>
        )}
      </section>
    </div>
  );
}
