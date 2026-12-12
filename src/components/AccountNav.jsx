import { NavLink } from "react-router";
export default function AccountNav() {
  return (
    <nav
      aria-label="Account services"
      className="flex flex-wrap gap-3 rounded-xl bg-primary p-4 text-white lg:flex-col"
    >
      <p className="w-full text-xs font-bold uppercase tracking-wider text-gold">
        Client account
      </p>
      {[
        ["/my-bookings", "My Bookings"],
        ["/favorites", "My Favorites"],
        ["/cars", "New Reservation"],
        ["/change-password", "Security & Password"],
      ].map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          className="rounded px-2 py-1 aria-[current=page]:text-gold"
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
