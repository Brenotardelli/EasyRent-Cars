import type { Reservation } from "../../types/reservation.types";
import { readDates } from "../search/schemas/searchSchema.ts";
const key = "easyRent.bookings.v1";
export function getBookings(): Reservation[] {
  try {
    const items: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    if (!Array.isArray(items)) return [];
    return items.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.carId === "string" &&
        readDates(new URLSearchParams(item), "0001-01-01"),
    );
  } catch {
    return [];
  }
}
export function saveBooking({
  carId,
  checkIn,
  checkOut,
}: Omit<Reservation, "id">) {
  const booking = { carId, checkIn, checkOut, id: crypto.randomUUID() };
  sessionStorage.setItem(key, JSON.stringify([booking, ...getBookings()]));
  return booking;
}
