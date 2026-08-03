import { http, HttpResponse } from "msw";
import { cars } from "./mockCars";

export const handlers = [
  http.get("/api/cars", () => {
    return HttpResponse.json(cars);
  }),
];
