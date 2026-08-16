import { useParams } from "react-router";

export default function ReservationPage() {
  const { carId } = useParams<{ carId: string }>();
  return <div>{carId}</div>;
}
