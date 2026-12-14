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
        state: { from: location.pathname + location.search + location.hash },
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
  const slug = encodeURIComponent(car.slug);
  return (
    <article id={car.slug} data-category={car.category} className="flex w-full flex-col justify-between overflow-hidden rounded-xl border border-primary/10 bg-white transition-colors hover:border-gold md:w-[calc(50%_-_0.75rem)] xl:w-[calc(33.333%_-_1rem)]">
      <div className="relative">
        <div className="absolute right-3 top-3"><FavoriteButton car={car} /></div>
        <img
          src={car.imageUrl || undefined}
          alt={car.name}
          className="h-48 w-full object-cover"
        />

        <div className="p-5">
          <p className="text-xs font-bold uppercase text-gold-ink">
            {categories[car.category] || car.category}
          </p>

          <h2 className="mt-1 font-heading text-lg font-bold text-primary">
            {car.name}
          </h2>

          <p className="mt-2 text-xs leading-6 text-slate">
            {car.description}
          </p>

          {/* Vehicle Specifications */}
          <div className="bg-canvas mt-3 p-2 rounded-lg grid grid-cols-2 text-center gap-1 flex-1">

            <div>
              <p className="text-[10px] text-slate">YEAR</p>
              <span className="text-xs font-bold">{car.year}</span>
            </div>

            <div>
              <p className="text-[10px] text-slate">FUEL</p>
              <span className="text-xs font-bold">{car.fuelType}</span>
            </div>

            <div>
              <p className="text-[10px] text-slate">GEAR</p>
              <span className="text-xs font-bold">{car.transmission}</span>
            </div>

            <div>
              <p className="text-[10px] text-slate">SEATS</p>
              <span className="text-xs font-bold">{car.seat}</span>
            </div>

          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-1">
        <p className="font-heading text-base font-bold text-primary">
          Starting from {money(car.dailyPrice)} / day
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <Link
            to={"/cars/" + slug + search}
            className="flex-1 rounded-lg bg-primary px-4 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-charcoal"
          >
            View Details &rarr;
          </Link>

          <Link
            to={"/booking/" + slug + search}
            className="flex-1 rounded-lg bg-gold px-4 py-2 text-center text-xs font-semibold text-primary transition-colors hover:bg-gold-hover"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
