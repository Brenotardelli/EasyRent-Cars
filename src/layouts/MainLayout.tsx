import { Tickets, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 text-2xl font-extrabold tracking-[-.055em]"
    >
      <img width="36" height="28" src="/favicon.svg" alt="" />
      EasyRent
    </Link>
  );
}
function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className={`z-10 w-full text-white ${home ? "absolute top-0" : "relative bg-ink"}`}
    >
      <div className="wrap flex h-20 items-center justify-between border-b border-white/15 lg:h-24">
        <Brand />
        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-6 bg-ink px-6 py-5 text-sm font-medium md:static md:flex md:flex-row md:gap-10 md:bg-transparent`}
        >
          {["Home", "Our fleet", "FAQ"].map((label, index) => (
            <Link
              key={label}
              className="hover:text-accent aria-[current=page]:text-accent"
              aria-current={home && index === 0 ? "page" : undefined}
              to={["/", "/#fleet", "/#faq"][index]}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/bookings"
            className="flex items-center gap-2 rounded-full border border-white/50 px-3 py-2.5 text-xs font-semibold hover:bg-white/15 sm:px-5 sm:text-sm"
          >
            <Tickets size={18} />
            My bookings
          </Link>
          <button
            className="md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export default function MainLayout() {
  const { pathname, key } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <Header key={key} home={pathname === "/"} />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="mt-20 bg-ink py-9 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <Brand />
          <p className="text-sm text-slate-300">
            Portfolio demo · All bookings are simulated
          </p>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  );
}
