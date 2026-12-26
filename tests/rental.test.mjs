import test from "node:test";
import assert from "node:assert/strict";
import {
  readDates,
  duration,
  defaultDates,
  nextDay,
} from "../src/features/search/schemas/searchSchema.ts";
import { reservationSchema } from "../src/features/reservation/schemas/reservationSchema.ts";
import {
  saveBooking,
  getBookings,
} from "../src/features/reservation/bookings.ts";
const today = "2028-03-25";
const dates = { checkIn: today, checkOut: "2028-03-28" };
test("counts calendar days across the Madrid daylight saving change", () => {
  const result = readDates(new URLSearchParams(dates), today);
  assert.deepEqual(result, dates);
  assert.equal(duration(result), 3);
});
test("handles year boundaries and leap days", () => {
  assert.deepEqual(defaultDates(new Date(2027, 11, 31)), {
    checkIn: "2028-01-01",
    checkOut: "2028-01-04",
  });
  assert.equal(nextDay("2028-02-28"), "2028-02-29");
});
test("rejects missing, malformed, past and unordered dates", () => {
  for (const checkIn of [
    "",
    "foo",
    "2028-03-24",
    "2028-03-28",
    "2028-03-29",
    "2028-02-30",
    "2028-03-25T12:00",
  ]) {
    assert.equal(
      readDates(new URLSearchParams({ ...dates, checkIn }), today),
      null,
    );
  }
  assert.equal(readDates(new URLSearchParams({ checkIn: today }), today), null);
  assert.equal(
    readDates(
      new URLSearchParams({ checkIn: today, checkOut: "2028-04-31" }),
      today,
    ),
    null,
  );
});
const driver = {
  fullName: "Alex Driver",
  email: "alex@example.com",
  phone: "+34910000000",
};
test("validates each driver field", () => {
  assert.ok(reservationSchema.safeParse(driver).success);
  for (const key of Object.keys(driver))
    assert.ok(
      !reservationSchema.safeParse({ ...driver, [key]: "wrong" }).success,
    );
});
test("recovers from broken storage and saves only trip data, newest first", () => {
  let raw = "{";
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: () => raw,
      setItem: (_, value) => {
        raw = value;
      },
    },
  });
  assert.deepEqual(getBookings(), []);
  const first = saveBooking({ ...driver, ...dates, carId: "01" });
  const second = saveBooking({ ...dates, carId: "02" });
  assert.deepEqual(getBookings(), [second, first]);
  assert.deepEqual(Object.keys(first).sort(), [
    "carId",
    "checkIn",
    "checkOut",
    "id",
  ]);
});
