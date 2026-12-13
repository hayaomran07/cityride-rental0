import { UserRound } from "lucide-react";
import { Link, NavLink } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";

export default function AccountNav({ children }) {
  const { logout } = useDemoAccount();

  return (
    <div className="bg-canvas text-primary font-body lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]">
  {/* Client Account Sidebar */}
  <aside id="account-menu" className="sticky top-[72px] hidden h-[calc(100dvh-72px)] flex-col self-start overflow-y-auto bg-primary text-white lg:flex">

    {/* Account Services Links */}
    <nav aria-label="Account services" className="space-y-2 p-5">
      <p className="mb-4 text-xs text-canvas/75">ACCOUNT SERVICES</p>

      <NavLink to="/my-bookings" className="block rounded p-2 text-sm hover:bg-charcoal hover:text-gold aria-[current=page]:border-l-4 aria-[current=page]:border-gold aria-[current=page]:bg-charcoal">
        My Bookings
      </NavLink>

      <NavLink to="/favorites" className="block rounded p-2 text-sm hover:bg-charcoal hover:text-gold aria-[current=page]:border-l-4 aria-[current=page]:border-gold aria-[current=page]:bg-charcoal">
        My Favorites
      </NavLink>

      <NavLink to="/cars" className="block rounded p-2 text-sm hover:bg-charcoal hover:text-gold aria-[current=page]:border-l-4 aria-[current=page]:border-gold aria-[current=page]:bg-charcoal">
        New Reservation
      </NavLink>

      <NavLink to="/change-password" className="block rounded p-2 text-sm hover:bg-charcoal hover:text-gold aria-[current=page]:border-l-4 aria-[current=page]:border-gold aria-[current=page]:bg-charcoal"> Security
        &amp; Password</NavLink>
    </nav>

    {/* Private Client Profile */}
    <div className="mt-auto border-t border-white/15 p-5">
      <div className="flex items-center gap-3">
        <UserRound className="h-10 w-10 rounded-xl border border-white/15 p-2" />

        <div>
          <p className="font-semibold">Private Client</p>
          <p className="text-xs text-gold">CityRide Member</p>
        </div>
      </div>

      <Link to="/" className="mt-5 block text-xs text-canvas/75 hover:text-white">Back to Account</Link>
      <button type="button" onClick={logout} className="mt-4 text-sm text-gold">Sign out</button>
    </div>
  </aside>

    {children}
  </div>
  );
}
