// Lucide Icons
import { CarFront, Heart, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import AccountNav from "../components/AccountNav";
import useCars from "../hooks/useCars";
import useDemoAccount from "../hooks/useDemoAccount";
import { money, categories } from "../components/FleetCard";

export default function Favorites() {
  // Favorites JavaScript
  const { favorites, toggleFavorite } = useDemoAccount();
  const { cars, loading, error } = useCars();
  const fleet = cars.filter(car => car.isBookable === true);
  const favoritecars = favorites
    .map(slug => fleet.find(car => car.slug === slug))
    .filter(Boolean);

  // Update car count
  function updateCount() {
    const count = favoritecars.length;
    let carcount;
    let showingcount;

    if (count === 1) {
      carcount = count + " Vehicle Saved";
      showingcount = count + " Saved Masterpiece";
    }
    else {
      carcount = count + " Vehicles Saved";
      showingcount = count + " Saved Masterpieces";
    }

    return { carcount, showingcount };
  }

  // Remove favorite car
  function removeFavorite(slug) {
    toggleFavorite(slug);
  }

  // Sort favorite cars
  const [currentOrder, setCurrentOrder] = useState("recent");

  if (currentOrder === "recent") {
    favoritecars.reverse();
  }

  const { carcount, showingcount } = updateCount();

  return (
    <AccountNav>
      <main className="mx-auto max-w-7xl px-4 py-7">

        <div className="flex flex-wrap gap-2 items-center justify-between text-xs text-slate mb-5">
          <p>Home / My Account / <span className="font-semibold text-primary">Favorites</span></p>
          <p className="bg-canvas p-2 text-gold-ink font-semibold">TARMAC READY CONCIERGE</p>
        </div>

        {/* Part 1: My Favorites Header */}
        <section className="bg-white rounded-xl p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">

          <div className="flex-1">
            <span className="bg-surface text-gold-ink text-xs font-semibold px-3 py-1 rounded-xl"> CURATED FLEET
              SHORTLIST</span>

            <h1 id="page-title" className="text-3xl sm:text-4xl font-bold font-heading mt-3"> My Favorites </h1>

            <p className="mt-3 text-sm text-charcoal/80"> Your preferred vehicles, all in one place. Instant allocation readiness
              and personalized tarmac preferences curated for your private membership tier.</p>
          </div>

          {/* Allocation Status */}
          <section className="bg-canvas rounded-lg p-4 sm:w-56 shrink-0">
            <p className="text-xs font-bold tracking-wider text-slate">ALLOCATION STATUS</p>

            <h2 className="text-xl font-semibold mt-2"><span id="carcount" aria-live="polite">{loading || error ? "—" : carcount}</span></h2>

            <div className="flex items-center justify-between gap-3 mt-3">
              <span className="text-xs text-green-600">Private Garage</span>
              <span className="text-xs font-bold text-gold-ink">CityRide</span>
            </div>
          </section>

        </section>

        {/* Part 2: Saved Vehicles Header */}
        <section className="bg-white rounded-lg p-4 flex flex-wrap items-center justify-between gap-4 mt-5">

          <div className="flex items-center gap-3 font-semibold"><CarFront className="w-6 h-6" />
            <p>Showing <span id="showingcount">{showingcount}</span></p>
          </div>

          <p className="text-xs text-slate"> Saved in this browser</p>

          <div className="flex min-w-0 flex-col gap-2">

            <div className="flex items-center gap-2">
              <label htmlFor="sortfavorites" className="text-sm">Order:</label>

              <select id="sortfavorites" value={currentOrder} onChange={event => setCurrentOrder(event.target.value)}
                className="bg-surface p-2 text-xs rounded-sm">
                <option value="recent">Sort by: Recently Added</option>
                <option value="oldest">Sort by: Oldest Added</option>
              </select>
            </div>

            <Link to="/cars" className="text-xs font-semibold text-gold-ink"> Explore Entire Fleet
              (<span>{fleet.length}</span> Vehicles) &rarr;</Link>
          </div>

        </section>

        {/* Part 3: Favorite Vehicle Cards */}
        {loading || error ? (
          <p role="status">{error || "Loading saved vehicles…"}</p>
        ) : favoritecars.length > 0 ? (
          <section id="favoritecars" className="grid grid-cols-1 sm:grid-cols-2 min-[1160px]:grid-cols-3 min-[1440px]:grid-cols-4 gap-4 mt-5">

            {/* Car Card */}
            {favoritecars.map(car => (
              <div key={car.slug} className="favoritecard min-w-0 bg-white rounded-xl flex flex-col overflow-hidden">

                {/* Vehicle Photo */}
                <div className="relative">

                  <img src={car.imageUrl || undefined}
                    alt={car.name} className="w-full aspect-video object-cover" />

                  <span className="absolute top-2 left-2 bg-green-600 text-white text-[10px] p-1 rounded-sm">
                    {categories[car.category] || car.category}</span>

                  <button type="button" className="removefavorite absolute top-2 right-2 bg-charcoal rounded-full p-2"
                    onClick={() => removeFavorite(car.slug)} aria-label={"Remove " + car.name + " from favorites"}>
                    <Heart className="w-5 h-5 text-gold" /></button>

                  <p className="absolute bottom-3 left-3 bg-charcoal text-white font-bold p-1 rounded-sm"> {money(car.dailyPrice)} <span
                      className="text-xs font-normal">/ day</span> </p>

                </div>

                {/* Vehicle Information */}
                <section className="p-3 flex flex-col flex-1">

                  <div className="flex flex-col min-h-16">
                    <span className="text-xs font-semibold text-gold-ink">{car.bodyStyle}</span>
                    <h3 className="font-bold text-lg mt-1">{car.name}</h3>
                  </div>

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

                  {/* Vehicle Details */}
                  <details className="mt-5">

                    <summary className="cursor-pointer rounded-sm bg-primary/5 px-4 py-3 text-xs font-semibold text-center"> View
                      Details</summary>

                    <div className="mt-3 space-y-2 rounded-lg bg-canvas p-3 text-xs">

                      <p className="font-semibold">Car: <span className="name_car_booking font-normal text-charcoal/80">{car.name}</span></p>
                      <p>{car.description}</p>
                      <Link to={"/cars/" + encodeURIComponent(car.slug)} className="underline">Full vehicle details</Link>

                    </div>

                  </details>

                  <Link to={"/booking/" + encodeURIComponent(car.slug)} className="mt-3 w-full text-center rounded-sm bg-gold px-4 py-3 text-xs font-semibold">
                    Book This Car </Link>

                </section>
              </div>
            ))}

          </section>
        ) : (
          <>
            {/* Part 5: Empty State Prototype */}
            <section id="emptystate" className="bg-white rounded-xl mt-5 p-8 flex flex-col items-center text-center">

              <div className="bg-canvas rounded-xl p-4">
                <Heart className="w-8 h-8 text-slate" />
              </div>

              <h2 className="text-2xl font-bold mt-2"> No Saved Vehicles in Garage?</h2>
              <p className="text-sm text-charcoal/80 mt-2"> Click the heart icon on any vehicle in <span
                  className="font-bold text-primary">Our Cars</span> to build your private garage.</p>

              <Link to="/cars" className="bg-gold px-6 py-3 mt-5 rounded-sm font-semibold flex items-center gap-2"> Browse
                Our Fleet <ArrowRight className="w-5 h-5" /></Link>

            </section>
          </>
        )}

      </main>
    </AccountNav>
  );
}
