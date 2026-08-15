import { Outlet } from "react-router";
import SearchForm from "../features/search/components/SearchForm";

export default function MainLayout() {
  return (
    <div>
      <SearchForm />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
