import {
  dateLabel,
  duration,
  locationName,
  type SearchValues,
} from "../../search/schemas/searchSchema";
import { formatPrice } from "../../../utils/formatPrice";
export default function ReservationDetails({
  dates,
  price,
}: {
  dates: SearchValues;
  price: number;
}) {
  const days = duration(dates);
  return (
    <dl className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-sm sm:text-base">
      {[
        ["Location", locationName + " · T1"],
        ["Pick-up", dateLabel(dates.checkIn)],
        ["Return", dateLabel(dates.checkOut)],
        ["Opening hours", "10:00 – 22:00"],
      ].map(([label, value]) => (
        <div key={label} className="flex justify-between gap-3">
          <dt className="text-slate-600">{label}</dt>
          <dd className="text-right font-medium">{value}</dd>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5 font-semibold">
        <dt>
          {days} {days === 1 ? "day" : "days"} × {formatPrice(price)}
        </dt>
        <dd className="text-xl">Total {formatPrice(price * days)}</dd>
      </div>
    </dl>
  );
}
