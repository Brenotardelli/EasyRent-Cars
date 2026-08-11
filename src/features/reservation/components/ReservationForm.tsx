import imageBg from "../../../assets/cars/image-bg.png";

export default function ReservationForm() {
  return (
    <section className="relative w-full overflow-hidden mask-b-from-10% mask-b-to-95% h-[60vh]">
      <img
        src={imageBg}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/40 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8"></div>
    </section>
  );
}
