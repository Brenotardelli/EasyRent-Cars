import { apiFetch } from "../../../api/fetch/apiFetch";
import type { Reservation } from "../../../types/reservation.types";

export async function getReservationById(id: string): Promise<Reservation> {
  return await apiFetch<Reservation>(`/api/reservations/${id}`);
}
