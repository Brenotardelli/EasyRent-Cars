import { useQuery } from "@tanstack/react-query";
import { getReservationById } from "../services/getReservationById";

export function useReservationQuery(reservationId?: string) {
  return useQuery({
    queryKey: ["reservation", reservationId],
    queryFn: () => getReservationById(reservationId!),
    enabled: Boolean(reservationId),
  });
}
