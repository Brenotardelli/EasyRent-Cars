import { apiFetch } from "../../../api/fetch/apiFetch";
import type { Reservation } from "../../../types/reservation.types";
import type { ReservationPayload } from "../schemas/reservationSchema";

export async function createReservation(payload: ReservationPayload): Promise<Reservation> {
  return await apiFetch<Reservation>("/api/reservations", {
    method: "POST",
    body: payload,
  });
}
