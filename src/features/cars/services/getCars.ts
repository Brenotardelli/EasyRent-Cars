import { apiFetch } from "../../../api/fetch/apiFetch";
import type { Car } from "../../../types/car.types";

export async function getCars() {
  return await apiFetch<Car[]>("/api/cars");
}
