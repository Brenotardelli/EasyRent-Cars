import { http, HttpResponse } from "msw";
import { reservationPayloadSchema } from "../../features/reservation/schemas/reservationSchema";
import { type Reservation } from "../../types/reservation.types";
import { cars } from "./mockCars";

const reservations: Reservation[] = [];

export const handlers = [
  http.get("/api/cars", () => {
    return HttpResponse.json(cars);
  }),

  http.get("/api/reservations/:id", ({ params }) => {
    const { id } = params;
    const reservation = reservations.find((item) => item.id === id);

    if (!reservation) {
      return HttpResponse.json({ error: "Reservation not found" }, { status: 404 });
    }

    return HttpResponse.json(reservation);
  }),

  http.post("/api/reservations", async ({ request }) => {
    const body = await request.json();

    const validationResult = reservationPayloadSchema.safeParse(body);

    if (!validationResult.success) {
      return HttpResponse.json(
        {
          error: "Invalid reservation data",
          details: validationResult.error.issues,
        },
        { status: 400 },
      );
    }

    const payload = validationResult.data;
    const id = crypto.randomUUID();

    const reservation: Reservation = {
      ...payload,
      id,
    };

    reservations.push(reservation);

    return HttpResponse.json(reservation, { status: 201 });
  }),
];
