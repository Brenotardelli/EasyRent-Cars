import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import CarsPage from "../pages/CarsPage";
import ConfirmationPage from "../pages/ConfirmationPage";
import HomePage from "../pages/HomePage";
import ReservationPage from "../pages/ReservationPage";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/cars", element: <CarsPage /> },
      { path: "/cars/:carId/reserve", element: <ReservationPage /> },
      { path: "/reservations/:reservationId", element: <ConfirmationPage /> },
    ],
  },
]);
