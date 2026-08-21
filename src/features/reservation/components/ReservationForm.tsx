import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { reservationSchema, type ReservationValues } from "../schemas/reservationSchema";

const inputClasses =
  "rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100";

type ReservationFormProps = {
  onSubmit: (values: ReservationValues) => void;
  isPending: boolean;
  isError: boolean;
};

export default function ReservationForm({ onSubmit, isPending, isError }: ReservationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto flex max-w-md flex-col gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          {...register("fullName")}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={inputClasses}
        />
        {errors.fullName && (
          <span id="fullName-error" className="text-sm text-red-600">
            {errors.fullName.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClasses}
        />
        {errors.email && (
          <span id="email-error" className="text-sm text-red-600">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          {...register("phone")}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={inputClasses}
        />
        {errors.phone && (
          <span id="phone-error" className="text-sm text-red-600">
            {errors.phone.message}
          </span>
        )}
      </div>

      {isError && <p className="text-sm text-red-600">Could not complete the reservation. Please try again.</p>}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Reserving..." : "Reserve"}
      </button>
    </form>
  );
}
