import type { SearchValues } from "../features/search/schemas/searchSchema";
export type Reservation = SearchValues & { id: string; carId: string };
