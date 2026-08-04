import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api/fetch/queryClient";
import CarsList from "./features/cars/components/CarsList";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CarsList />
    </QueryClientProvider>
  );
}
