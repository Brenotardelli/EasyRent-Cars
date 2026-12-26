import { useState } from "react";
import { cars } from "../fleet";
import SearchForm from "../../search/components/SearchForm";
import {
  defaultDates,
  duration,
  readDates,
  type SearchValues,
} from "../../search/schemas/searchSchema";
import CategoryFilter, { type Filter } from "./CategoryFilter";
import CarCard from "./CarCard";
export default function CarsList({ dates }: { dates?: SearchValues | null }) {
  const [category, setCategory] = useState<Filter>("All cars");
  const [selected, setSelected] = useState(() => dates ?? defaultDates());
  const query = new URLSearchParams(selected);
  const valid = readDates(query);
  const filtered = cars.filter(
    (car) => category === "All cars" || category === car.category,
  );
  return (
    <>
      <SearchForm dates={selected} setDates={setSelected} />
      <section
        id="fleet"
        className="mt-12 scroll-mt-72 md:scroll-mt-48 md:mt-16"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
          <h2 className="title">{dates ? "Choose your car" : "Our fleet"}</h2>
          <CategoryFilter value={category} onChange={setCategory} />
        </div>
        {!valid ? (
          <p role="alert">
            Choose a valid pick-up date and a later return date.
          </p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                query={query.toString()}
                days={dates ? duration(valid) : 0}
              />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
