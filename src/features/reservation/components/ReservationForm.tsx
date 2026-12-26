import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  reservationSchema,
  type ReservationValues,
} from "../schemas/reservationSchema";
import Button from "../../../ui/Button";
const fields = [
  ["fullName", "Full name", "text", "Alex Driver"],
  ["email", "Email", "email", "alex@example.com"],
  ["phone", "Phone", "tel", "+34910000000"],
] as const;
export default function ReservationForm({
  onSubmit,
}: {
  onSubmit: () => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReservationValues>({ resolver: zodResolver(reservationSchema) });
  return (
    <form
      className="panel flex flex-col gap-5"
      noValidate
      autoComplete="off"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h2 className="text-2xl font-bold">Driver details</h2>
      <p className="text-sm text-slate-600">
        Demo only. Use fictional details. Contact information stays in this form
        and is discarded after submission.
      </p>
      {fields.map(([name, label, type, placeholder]) => (
        <div key={name}>
          <label htmlFor={name} className="text-sm font-semibold">
            {label}
          </label>
          <input
            id={name}
            {...register(name)}
            type={type}
            placeholder={placeholder}
            required
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? name + "-error" : undefined}
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
          />
          {errors[name] && (
            <p
              role="alert"
              id={name + "-error"}
              className="mt-1 text-sm text-red-700"
            >
              {errors[name].message}
            </p>
          )}
        </div>
      ))}
      <Button disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Confirm demo booking"}
      </Button>
    </form>
  );
}
