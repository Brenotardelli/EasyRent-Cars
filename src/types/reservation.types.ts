import { type ReservationPayload } from "../features/reservation/schemas/reservationSchema";

export type Reservation = ReservationPayload & {
  id: string;
};
