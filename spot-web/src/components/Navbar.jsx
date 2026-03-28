import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Parking", path: "/deals" },
  { label: "Reservation", path: "/reservation" },
  { label: "History", path: "/booking-history" },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-[999] bg-[#59BCC6] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-6 lg:px-8">

        {/* LEFT : LOGO + BRAND */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="SPOT Logo"
            className="h-9 w-9 object-contain"
          />

          <span className="text-2xl font-black tracking-wide">
            SPOT
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`transition ${
                  isActive
                    ? "font-semibold opacity-100 underline underline-offset-8"
                    : "opacity-90 hover:opacity-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* BUTTON */}
          <Link
            to="/reservation"
            className="rounded-full border border-white px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Book Yours
          </Link>
        </nav>
      </div>
    </header>
  );
}