import { useCarsQuery } from "../hooks/useCarsQuery";

export default function CarsList() {
  const { data, isLoading, isError } = useCarsQuery();

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (isError) {
    return <p>Error loading cars.</p>;
  }
  return (
    <div>
      <h1>Cars</h1>
      <ul>
        {data?.map((car) => (
          <li key={car.id}>
            <p>{car.model}</p>
            <img src={car.imageUrl} alt={car.model} />
          </li>
        ))}
      </ul>
    </div>
  );
}
