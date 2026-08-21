import { differenceInCalendarDays, format, parseISO, startOfDay } from "date-fns";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { useCarById } from "../features/cars/hooks/useCarById";
import CarSummary from "../features/reservation/components/CarSummary";
import ReservationForm from "../features/reservation/components/ReservationForm";
import { useCreateReservation } from "../features/reservation/hooks/useCreateReservation";
import type { ReservationValues } from "../features/reservation/schemas/reservationSchema";
import { formatPrice } from "../utils/formatPrice";

export default function ReservationPage() {
  const { carId } = useParams<{ carId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { carById, isLoading, isError: isCarError } = useCarById(carId);
  const { mutate, isPending, isError: isReservationError } = useCreateReservation();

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

  function handleReservationSubmit(values: ReservationValues) {
    if (!carById || !hasValidDates || checkInParam === null || checkOutParam === null) {
      return;
    }

    const finalReservation = {
      ...values,
      carId: carById.id,
      carModel: carById.model,
      checkIn: checkInParam,
      checkOut: checkOutParam,
      totalDays,
      totalPrice,
    };

    mutate(finalReservation, {
      onSuccess: (reservation) => {
        navigate(`/reservations/${reservation.id}`);
      },
      onError: (error) => {
        console.error("Reservation failed:", error);
      },
    });
  }

  if (isLoading) {
    return <div>Loading car details...</div>;
  }

  if (isCarError) {
    return <div>We could not load the car details. Please try again.</div>;
  }

  if (!carById) {
    return <div>Car not found.</div>;
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Reserve your car</h1>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <CarSummary car={carById} />

          {!hasValidDates ? (
            <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600 shadow-sm">
              Select the check-in and check-out dates to calculate the total.
            </p>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="space-y-2">
                <p>Check-in: {format(checkInDate, "dd/MM/yyyy")}</p>
                <p>Check-out: {format(checkOutDate, "dd/MM/yyyy")}</p>
                <p>Total days: {totalDays}</p>
                <p>Total: {formatPrice(totalPrice)}</p>
              </div>
            </div>
          )}
        </div>

        {hasValidDates ? (
          <ReservationForm onSubmit={handleReservationSubmit} isPending={isPending} isError={isReservationError} />
        ) : null}
      </div>
    </div>
  );
}
