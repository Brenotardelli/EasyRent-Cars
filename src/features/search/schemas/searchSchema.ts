import {
  addDays,
  format,
  isValid,
  parseISO,
  differenceInCalendarDays,
} from "date-fns";

export type SearchValues = { checkIn: string; checkOut: string };
export const locationName = "Madrid Barajas Airport";
export const dateLabel = (date: string) =>
  format(parseISO(date), "EEE, dd MMM yyyy");
export const isoDay = (date: Date) => format(date, "yyyy-MM-dd");
export const nextDay = (date: string) => isoDay(addDays(parseISO(date), 1));
export const duration = ({ checkIn, checkOut }: SearchValues) =>
  differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn));
function validDay(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && isValid(parseISO(value));
}
export function readDates(
  params: URLSearchParams,
  today = isoDay(new Date()),
): SearchValues | null {
  const checkIn = params.get("checkIn") ?? "";
  const checkOut = params.get("checkOut") ?? "";
  return validDay(checkIn) &&
    validDay(checkOut) &&
    checkIn >= today &&
    checkOut > checkIn
    ? { checkIn, checkOut }
    : null;
}
export function defaultDates(now = new Date()): SearchValues {
  return {
    checkIn: isoDay(addDays(now, 1)),
    checkOut: isoDay(addDays(now, 4)),
  };
}
