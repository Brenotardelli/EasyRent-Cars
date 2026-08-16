import type { Car } from "../../../types/car.types";
import { useCarsQuery } from "./useCarsQuery";

export function useCarById(carId?: string) {
  const { data, isLoading, isError } = useCarsQuery();

  const carById: Car | undefined = !carId ? undefined : (data ?? []).find((car) => car.id === carId);

  return {
    carById,
    isLoading,
    isError,
  };
}
