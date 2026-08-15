import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import CarsPage from "../pages/CarsPage";
import HomePage from "../pages/HomePage";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/cars", element: <CarsPage /> },
    ],
  },
]);
