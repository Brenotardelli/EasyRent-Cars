import { startOfDay } from "date-fns";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";

type DateRangePickerProps = {
  value?: DateRange;
  onSelect: (range: DateRange | undefined) => void;
};

export default function DateRangePicker({ value, onSelect }: DateRangePickerProps) {
  return (
    <DayPicker
      mode="range"
      selected={value}
      onSelect={onSelect}
      numberOfMonths={2}
      disabled={{ before: startOfDay(new Date()) }}
    />
  );
}
