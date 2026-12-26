import { useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import { cars } from "../features/cars/fleet";
import { readDates } from "../features/search/schemas/searchSchema";
import { saveBooking } from "../features/reservation/bookings";
import ReservationForm from "../features/reservation/components/ReservationForm";
import CarSummary from "../features/reservation/components/CarSummary";
import Notice from "../ui/Notice";
export default function ReservationPage() {
  const { carId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const car = cars.find((item) => item.id === carId);
  const dates = readDates(params);
  if (!car || !dates)
    return (
      <Notice
        message={!car ? "Car not found" : "Please choose new rental dates"}
      />
    );
  return (
    <div className="wrap max-w-5xl pt-10">
      <Link
        to={"/cars?" + new URLSearchParams(dates)}
        className="text-sm font-medium"
      >
        ← Change car or dates
      </Link>
      <h1 className="title my-7">Review your booking</h1>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <CarSummary car={car} dates={dates} showDetails />
        <ReservationForm
          onSubmit={async () => {
            if (!readDates(params)) {
              setError("Your dates have expired. Please change dates.");
              return;
            }
            try {
              const { id } = saveBooking({ carId: car.id, ...dates });
              await navigate("/reservations/" + id, { replace: true });
            } catch {
              setError(
                "Could not save your demo booking. Allow session storage and try again.",
              );
            }
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-4 text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
