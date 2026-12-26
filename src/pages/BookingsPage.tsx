import { Link } from "react-router-dom";
import { getBookings } from "../features/reservation/bookings";
import { cars } from "../features/cars/fleet";
import { dateLabel } from "../features/search/schemas/searchSchema";
export default function BookingsPage() {
  const bookings = getBookings();
  return (
    <div className="wrap max-w-3xl pt-12">
      <h1 className="title">My bookings</h1>
      <p className="my-6 text-slate-600">
        {bookings.length
          ? "Demo bookings are kept until you close this tab."
          : "No demo bookings in this tab yet."}
      </p>
      {bookings.map((b) => (
        <Link
          key={b.id}
          className="panel mb-4 block hover:border-ink"
          to={"/reservations/" + b.id}
        >
          <strong>{cars.find((c) => c.id === b.carId)?.model} →</strong>
          <p className="mt-2 text-sm">
            {dateLabel(b.checkIn)} – {dateLabel(b.checkOut)}
          </p>
        </Link>
      ))}
      <Link to="/#fleet" className="action">
        Explore cars
      </Link>
    </div>
  );
}
