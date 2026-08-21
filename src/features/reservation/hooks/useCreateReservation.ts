import { useMutation } from "@tanstack/react-query";
import { createReservation } from "../services/createReservation";

export function useCreateReservation() {
  return useMutation({
    mutationFn: createReservation,
  });
}
