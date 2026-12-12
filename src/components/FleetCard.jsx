import { Heart } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
export const categories = {
  luxury: "Luxury & Premium",
  performance: "Performance",
  exotic: "Exotic",
  economy: "Economy",
  suv: "SUVs",
};
export function money(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}
export function FavoriteButton({ car }) {
  const { favorites, toggleFavorite, signedIn } = useDemoAccount();
  const location = useLocation(),
    navigate = useNavigate();
  const active = favorites.includes(car.slug);
  function toggle() {
    if (signedIn) toggleFavorite(car.slug);
    else
      navigate("/login", {
        state: { from: location.pathname + location.search },
      });
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${active ? "Remove" : "Save"} ${car.name} ${active ? "from" : "to"} favorites`}
      aria-pressed={active}
      className="rounded-full bg-white/80 p-3 text-[#BA1A1A] shadow transition-colors duration-150 hover:bg-white/90"
    >
      <Heart size={18} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
export default function FleetCard({ car, search = "" }) {
  const path = "/cars/" + encodeURIComponent(car.slug);
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative bg-primary">
        {car.imageUrl && (
          <img
            className="aspect-video w-full object-cover"
            src={car.imageUrl}
            alt={car.name}
          />
        )}
        <div className="absolute right-3 top-3">
          <FavoriteButton car={car} />
        </div>
      </div>
      <div className="space-y-3 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#755A26]">
          {categories[car.category] || car.category}
        </p>
        <h2 className="font-heading text-xl font-bold">{car.name}</h2>
        <p className="text-sm text-charcoal">{car.description}</p>
        <p className="text-sm">
          {[car.year, car.fuelType, car.seat && car.seat + " seats"]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <strong>{money(car.dailyPrice)} / day</strong>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link
            className="flex items-center px-4 py-2  bg-primary text-canvas transition-colors duration-150 hover:bg-primary/90"
            to={path + search}
          >
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
