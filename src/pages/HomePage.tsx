import image from "../assets/cars/image-bg.jpg";
import CarsList from "../features/cars/components/CarsList";
import FAQ from "../ui/FAQ";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate text-white">
        <img
          src={image}
          fetchPriority="high"
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover object-[68%_58%] md:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#040c19]/95 via-[#040c19]/45 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#040c19]/60 max-md:via-[#040c19]/45 md:via-transparent to-[#040c19]/35" />
        <div className="wrap flex min-h-[490px] flex-col justify-center pb-44 pt-24 md:min-h-[clamp(540px,43vw,660px)] md:pb-12">
          <h1 className="text-[clamp(2.35rem,5.4vw,5.1rem)] leading-[1.04] font-bold tracking-[-.058em]">
            Explore <span className="text-accent">Madrid</span>
            <br />
            on your terms.
          </h1>
          <p className="mt-6 max-w-72 text-base leading-relaxed text-white/90 lg:max-w-md lg:text-lg">
            Rent a car at Madrid Barajas Airport and hit the road at your own
            pace.
          </p>
        </div>
      </section>
      <div className="wrap relative -mt-20 md:-mt-14">
        <CarsList />
        <FAQ />
      </div>
    </>
  );
}
