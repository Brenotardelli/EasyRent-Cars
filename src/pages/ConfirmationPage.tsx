import { format, parseISO } from "date-fns";
import { useParams } from "react-router";
import { useReservationQuery } from "../features/reservation/hooks/useReservationQuery";
import { formatPrice } from "../utils/formatPrice";

export default function ConfirmationPage() {
  const { reservationId } = useParams<{ reservationId: string }>();
  const { data: reservation, isLoading, isError } = useReservationQuery(reservationId);

  if (isLoading) {
    return <div>Loading reservation details...</div>;
  }

  if (isError) {
    return <div>We could not load the reservation details. Please try again.</div>;
  }

  if (!reservation) {
    return <div>Reservation not found.</div>;
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-3 text-3xl font-bold">Reservation confirmed</h1>
        <p className="mb-4 rounded-md bg-sky-50 p-4 text-lg font-medium text-sky-900">
          Hello, {reservation.fullName}! Thank you for your reservation.
        </p>
        <p className="mb-6 text-slate-600">A confirmation email was sent to {reservation.email}.</p>

        <div className="space-y-2">
          <p>Reservation ID: {reservation.id}</p>
          <p>Car: {reservation.carModel}</p>
          <p>Check-in: {format(parseISO(reservation.checkIn), "dd/MM/yyyy")}</p>
          <p>Check-out: {format(parseISO(reservation.checkOut), "dd/MM/yyyy")}</p>
          <p>Total: {formatPrice(reservation.totalPrice)}</p>
          <p>Pickup location: Barajas Airport, Madrid, Terminal 1</p>
          <p>Pickup hours: 10:00 to 22:00</p>
        </div>
      </div>
    </div>
  );
}
