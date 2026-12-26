import { Link, useParams } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import { cars } from "../features/cars/fleet";
import { getBookings } from "../features/reservation/bookings";
import CarSummary from "../features/reservation/components/CarSummary";
import Notice from "../ui/Notice";
export default function ConfirmationPage() {
  const { reservationId } = useParams();
  const booking = getBookings().find((item) => item.id === reservationId);
  const car = cars.find((item) => item.id === booking?.carId);
  if (!booking || !car)
    return <Notice message="Booking not found in this tab" />;
  return (
    <div className="wrap max-w-xl pt-10">
      <CircleCheck size={40} className="text-green-700" />
      <h1 className="title mt-4">Demo booking confirmed</h1>
      <p className="my-5 text-slate-600">
        Reference #{booking.id.slice(0, 8)} · No car was booked or payment
        taken.
      </p>
      <CarSummary car={car} dates={booking} />
      <Link className="action mt-6" to="/bookings">
        My bookings
      </Link>
    </div>
  );
}
