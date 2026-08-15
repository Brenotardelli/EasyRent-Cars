import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createSearchParams, useNavigate, useSearchParams } from "react-router";
import imageBg from "../../../assets/cars/image-bg.png";
import { searchSchema, type SearchValues } from "../schemas/searchSchema";
export default function SearchForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      checkIn: searchParams.get("checkIn") ?? "",
      checkOut: searchParams.get("checkOut") ?? "",
    },
  });

  function onSubmit(data: SearchValues) {
    navigate(`/cars?${createSearchParams(data)}`);
  }

  return (
    <section className="relative w-full overflow-hidden mask-b-from-10% mask-b-to-95% h-[60vh]">
      <img
        src={imageBg}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/40 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div>
            <label htmlFor="checkIn">check-in</label>
            <input id="checkIn" type="date" {...register("checkIn")} />
            {errors.checkIn && <span>{errors.checkIn.message}</span>}
          </div>

          <div>
            <label htmlFor="checkOut">check-out</label>
            <input id="checkOut" type="date" {...register("checkOut")} />
            {errors.checkOut && <span>{errors.checkOut.message}</span>}
          </div>

          <button type="submit">Search Cars</button>
        </form>
      </div>
    </section>
  );
}
