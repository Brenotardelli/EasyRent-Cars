import { CalendarDays, MapPin, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../../ui/Button";
import {
  dateLabel,
  isoDay,
  locationName,
  nextDay,
  readDates,
  type SearchValues,
} from "../schemas/searchSchema";

type DateFieldProps = {
  label: string;
  value: string;
  min: string;
  max?: string;
  onChange: (date: string) => void;
};
function DateField({
  label,
  value,
  min,
  max = "9999-12-31",
  onChange,
}: DateFieldProps) {
  return (
    <label className="relative flex min-h-14 items-center gap-3 md:border-l md:border-slate-200 md:pl-5 lg:pl-8 focus-within:ring-2 focus-within:ring-blue-500">
      <CalendarDays className="hidden lg:block text-orange-600" size={22} />
      <span>
        <span className="block text-sm text-slate-500">{label}</span>
        <span className="mt-1 block text-sm lg:text-base font-semibold">
          {value ? dateLabel(value) : "Select date"}
        </span>
      </span>
      <input
        type="date"
        aria-label={label}
        required
        value={value}
        min={min}
        max={max}
        onClick={(event) => {
          if (window.self === window.top) event.currentTarget.showPicker?.();
        }}
        onChange={(event) => {
          const date = event.target.value;
          if (date.length <= 10 && date <= event.target.max) onChange(date);
        }}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </label>
  );
}

export default function SearchForm({
  dates,
  setDates,
}: {
  dates: SearchValues;
  setDates: (dates: SearchValues) => void;
}) {
  const navigate = useNavigate();
  const today = isoDay(new Date());
  return (
    <form
      className="grid grid-cols-2 items-center gap-y-3 rounded-2xl bg-white p-5 text-ink shadow-[0_10px_36px_#10182516] md:grid-cols-[1.25fr_1fr_1fr_auto] lg:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const params = new URLSearchParams(dates);
        if (readDates(params)) navigate("/cars?" + params);
      }}
    >
      <div className="col-span-2 flex items-center gap-3 border-b border-slate-200 pb-4 md:col-span-1 md:border-0 md:pb-0 lg:pl-2">
        <MapPin className="text-orange-600" size={24} />
        <div>
          <p className="text-sm text-slate-500">Pick-up & return</p>
          <p className="mt-1 text-sm font-semibold lg:text-base">
            {locationName}
          </p>
        </div>
      </div>
      <DateField
        label="Pick-up date"
        max="9999-12-30"
        value={dates.checkIn}
        min={today}
        onChange={(checkIn) =>
          setDates({
            checkIn,
            checkOut:
              checkIn && checkIn >= dates.checkOut
                ? nextDay(checkIn)
                : dates.checkOut,
          })
        }
      />
      <DateField
        label="Return date"
        value={dates.checkOut}
        min={dates.checkIn ? nextDay(dates.checkIn) : today}
        onChange={(checkOut) => setDates({ ...dates, checkOut })}
      />
      <Button className="col-span-2 md:col-span-1 lg:min-w-48 lg:min-h-16">
        <Search size={20} />
        Search cars
      </Button>
    </form>
  );
}
