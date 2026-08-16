import { zodResolver } from "@hookform/resolvers/zod";
import { format, isAfter, parseISO } from "date-fns";
import { useEffect, useRef, useState } from "react";
import type { DateRange } from "react-day-picker";
import { useForm, useWatch } from "react-hook-form";
import { createSearchParams, useNavigate, useSearchParams } from "react-router";
import imageBg from "../../../assets/cars/image-bg.png";
import { searchSchema, type SearchValues } from "../schemas/searchSchema";
import DateRangePicker from "./DateRangePicker";

export default function SearchForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  const {
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      checkIn: searchParams.get("checkIn") ?? "",
      checkOut: searchParams.get("checkOut") ?? "",
    },
  });

  const checkInValue = useWatch({ control, name: "checkIn" });
  const checkOutValue = useWatch({ control, name: "checkOut" });

  const buttonText =
    checkInValue && checkOutValue ? (
      <div className="flex items-center gap-1.5 text-sm">
        <span className="font-semibold text-gray-400">Check-in:</span>
        <span className="font-bold text-white">{format(parseISO(checkInValue), "dd/MM/yyyy")}</span>
        <span className="ml-2 font-semibold text-gray-400">Check-out:</span>
        <span className="font-bold text-white">{format(parseISO(checkOutValue), "dd/MM/yyyy")}</span>
      </div>
    ) : (
      <span className="text-gray-400">Select dates</span>
    );

  const hasDateRange = Boolean(checkInValue && checkOutValue);

  const range: DateRange | undefined = hasDateRange
    ? {
        from: checkInValue ? parseISO(checkInValue) : undefined,
        to: checkOutValue ? parseISO(checkOutValue) : undefined,
      }
    : undefined;

  const errorMessage = errors.checkIn?.message ?? errors.checkOut?.message;

  function handleSelect(nextRange: DateRange | undefined) {
    const nextCheckIn = nextRange?.from ? format(nextRange.from, "yyyy-MM-dd") : "";
    const nextCheckOut = nextRange?.to ? format(nextRange.to, "yyyy-MM-dd") : "";
    const isValidRange = Boolean(nextRange?.from && nextRange?.to && isAfter(nextRange.to, nextRange.from));

    setValue("checkIn", nextCheckIn, { shouldValidate: isValidRange });
    setValue("checkOut", nextCheckOut, { shouldValidate: isValidRange });
  }

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const clickedInsidePicker = pickerRef.current?.contains(target);
      const clickedOnButton = (target as HTMLElement).closest("button");

      if (clickedInsidePicker || clickedOnButton) {
        return;
      }

      setIsOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function onSubmit(data: SearchValues) {
    navigate(`/cars?${createSearchParams(data)}`);
  }

  return (
    <section className="relative w-full overflow-hidden h-[70vh]">
      <img
        src={imageBg}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/40 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div ref={pickerRef}>
            <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen((prev) => !prev)}>
              {buttonText}
            </button>

            {isOpen && <DateRangePicker value={range} onSelect={handleSelect} />}
          </div>

          {errorMessage && <span>{errorMessage}</span>}

          <div className="flex gap-3">
            <button type="submit">Search Cars</button>
            {hasDateRange && (
              <button type="button" onClick={() => reset({ checkIn: "", checkOut: "" })}>
                Reset
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
