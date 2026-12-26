import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import CarsPage from "../pages/CarsPage";
import ConfirmationPage from "../pages/ConfirmationPage";
import BookingsPage from "../pages/BookingsPage";
import Notice from "../ui/Notice";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    errorElement: <Notice message="Something went wrong" />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "cars", element: <CarsPage /> },
      {
        path: "cars/:carId/reserve",
        lazy: async () => ({
          Component: (await import("../pages/ReservationPage")).default,
        }),
      },
      { path: "reservations/:reservationId", element: <ConfirmationPage /> },
      { path: "bookings", element: <BookingsPage /> },
      { path: "*", element: <Notice message="Page not found" /> },
    ],
  },
]);
