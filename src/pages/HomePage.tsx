import CarsList from "../features/cars/components/CarsList";
import ReservationForm from "../features/reservation/components/ReservationForm";
export default function HomePage() {
  return (
    <main>
      <ReservationForm />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <CarsList />
      </div>
    </main>
  );
}
