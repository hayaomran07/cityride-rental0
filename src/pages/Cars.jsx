import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import FleetCard from "../components/FleetCard";
import useCars from "../hooks/useCars";

export default function Cars() {
  const { cars, loading, error, lastCarList } = useCars();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const [page, setPage] = useState(location.state?.page || 1);
  const [filters, setFilters] = useState(location.state?.filters || {
    q: "",
    sort: "featured",
    seats: "",
    fuel: "",
    gear: "",
    price: 2500,
  });
  const category = params.get("category") || "";
  const fleet = cars.filter(car => car.isBookable === true);

  // Keep the same car list when returning from sign in.
  useEffect(() => {
    lastCarList.current = {
      from: location.pathname + location.search + location.hash,
      page,
      filters,
    };
  }, [lastCarList, location, page, filters]);

  function update(key, value) {
    setFilters((old) => ({ ...old, [key]: value }));
    setPage(1);
  }

  function choose(value) {
    const next = new URLSearchParams(params);
    if (value) next.set("category", value);
    else next.delete("category");
    setParams(next);
    setPage(1);
  }

  const filtered = fleet.filter(car => {
    const fuel = (car.fuelType || "").toLowerCase();
    const gear = (car.transmission || "").toLowerCase();
    return (
      (!category || category === car.category) &&
      car.name.toLowerCase().includes(filters.q.trim().toLowerCase()) &&
      car.dailyPrice <= filters.price &&
      (!filters.seats ||
        (filters.seats === "5+"
          ? car.seat >= 5
          : car.seat === Number(filters.seats))) &&
      (!filters.fuel || fuel.includes(filters.fuel)) &&
      (!filters.gear ||
        (gear &&
          (filters.gear === "manual"
            ? gear.includes("manual")
            : !gear.includes("manual"))))
    );
  });
  if (filters.sort === "low")
    filtered.sort((a, b) => a.dailyPrice - b.dailyPrice);
  if (filters.sort === "high")
    filtered.sort((a, b) => b.dailyPrice - a.dailyPrice);
  if (filters.sort === "newest") filtered.sort((a, b) => b.year - a.year);

  const pages = Math.ceil(filtered.length / 6);
  const current = Math.min(page, pages) || 1;

  function reset() {
    setFilters({ q: "", sort: "featured", seats: "", fuel: "", gear: "", price: 2500 });
    choose("");
  }

  return (
    <main>
      <section className="bg-primary py-8 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <nav className="mb-4">
            <ul className="flex items-center gap-2 text-xs text-canvas/75">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-gold"
                >
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link
                  to="/cars"
                  className="font-medium text-white transition-colors hover:text-gold"
                >
                  Our Cars
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                FIND YOUR PERFECT RIDE
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
                Explore Our Fleet
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-canvas/75">
                Explore our diverse collection of vehicles, from luxury and performance cars to electric, hybrid, economy, and spacious SUVs. Find the perfect car for your journey with CityRide.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              <div className="rounded-lg border border-charcoal bg-charcoal px-2 py-3 sm:px-5">
                <p className="text-xs font-semibold uppercase text-canvas/75">
                  AVAILABLE NOW
                </p>
                <p className="mt-1 font-heading text-base sm:text-lg font-bold text-white">
                  {fleet.length} Vehicles
                </p>
              </div>

              <div className="rounded-lg border border-charcoal bg-charcoal px-2 py-3 sm:px-5">
                <p className="text-xs font-semibold uppercase text-canvas/75">
                  DELIVERY RADIUS
                </p>
                <p className="mt-1 font-heading text-base sm:text-lg font-bold text-gold">
                  VIP Worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <section className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-primary/10 bg-white p-4 2xl:flex-row 2xl:items-center">
          <div className="w-full xl:w-72">
            <label htmlFor="car-search" className="sr-only">Search Cars:</label>
            <input
              type="text"
              placeholder="Search by model or make..."
              id="car-search"
              name="search"
                value={filters.q} onChange={event => update("q", event.target.value)}
              className="w-full rounded-lg border border-primary/10 bg-canvas px-4 py-2.5 text-sm text-primary placeholder:text-slate focus:border-gold focus:bg-white focus:outline-none"
             />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
                  type="button"
                  aria-pressed={category === ""} onClick={() => choose("")}
                  className="rounded-full border border-primary/10 px-4 py-2 text-xs font-semibold transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              All Cars
            </button>
            <button
                  type="button"
                  aria-pressed={category === "luxury"} onClick={() => choose("luxury")}
                  className="rounded-full border border-primary/10 px-4 py-2 text-xs font-semibold transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Luxury &amp; Premium Cars
            </button>
            <button
                  type="button"
                  aria-pressed={category === "performance"} onClick={() => choose("performance")}
                  className="rounded-full border border-primary/10 px-4 py-2 text-xs font-semibold transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Performance Cars
            </button>
            <button
                  type="button"
                  aria-pressed={category === "exotic"} onClick={() => choose("exotic")}
                  className="rounded-full border border-primary/10 px-4 py-2 text-xs font-semibold transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Exotic Cars
            </button>
            <button
                  type="button"
                  aria-pressed={category === "economy"} onClick={() => choose("economy")}
                  className="rounded-full border border-primary/10 px-4 py-2 text-xs font-semibold transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Economy Cars
            </button>
            <button
                  type="button"
                  aria-pressed={category === "suv"} onClick={() => choose("suv")}
                  className="rounded-full border border-primary/10 px-4 py-2 text-xs font-semibold transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              SUVs &amp; Minivans
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="sort"
              className="text-xs font-semibold text-slate"
            >
              Sort By:
            </label>
            <select
              id="sort"
              name="sort" value={filters.sort} onChange={event => update("sort", event.target.value)}
              className="rounded-lg border border-primary/10 bg-canvas px-3.5 py-2 text-xs font-semibold text-primary focus:border-gold focus:bg-white focus:outline-none"
            >
              <option value="featured">Featured Collection</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </section>

        <div className="mt-8 flex flex-col items-start gap-8 lg:flex-row">
          <aside className="w-full rounded-xl border border-primary/10 bg-white p-6 lg:w-80">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-heading font-bold text-primary">Filter Fleet</h2>
              <button type="button" className="text-xs font-semibold text-slate transition-colors hover:text-primary" onClick={reset}>Reset All</button>
            </div>

            <h3 className="mb-4 text-xs font-semibold uppercase text-primary">Vehicle Type</h3>
            <div className="mb-6 space-y-3">
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={category === "luxury"} onChange={event => choose(event.target.checked ? "luxury" : "")} />Luxury &amp; Premium</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={category === "performance"} onChange={event => choose(event.target.checked ? "performance" : "")} />Performance</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={category === "exotic"} onChange={event => choose(event.target.checked ? "exotic" : "")} />Exotic</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={category === "economy"} onChange={event => choose(event.target.checked ? "economy" : "")} />Economy</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={category === "suv"} onChange={event => choose(event.target.checked ? "suv" : "")} />SUVs &amp; Minivans</label>
            </div>

            <h3 className="mb-4 text-xs font-semibold uppercase text-primary">Transmission</h3>
            <div className="mb-6 space-y-3">
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={filters.gear === "automatic"} onChange={event => update("gear", event.target.checked ? "automatic" : "")} />Automatic</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={filters.gear === "manual"} onChange={event => update("gear", event.target.checked ? "manual" : "")} />Manual</label>
            </div>

            <h3 className="mb-4 text-xs font-semibold uppercase text-primary">Drivetrain &amp; Engine</h3>
            <div className="mb-6 space-y-3">
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={filters.fuel === "gasoline"} onChange={event => update("fuel", event.target.checked ? "gasoline" : "")} />Petrol</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={filters.fuel === "diesel"} onChange={event => update("fuel", event.target.checked ? "diesel" : "")} />Diesel</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={filters.fuel === "hybrid"} onChange={event => update("fuel", event.target.checked ? "hybrid" : "")} />Hybrid</label>
              <label className="flex items-center gap-3 text-sm text-charcoal"><input type="checkbox" checked={filters.fuel === "electric"} onChange={event => update("fuel", event.target.checked ? "electric" : "")} />Electric</label>
            </div>

            <div className="mb-6">
              <div className="mb-3 flex items-center justify-between text-xs">
                <label htmlFor="price" className="font-semibold uppercase text-primary">Daily Rate Limit</label>
                <span className="font-semibold text-gold-ink">${filters.price.toLocaleString("en-US")} / day</span>
              </div>

              <input type="range" id="price" name="price" max="2500" min="0" value={filters.price} onChange={event => update("price", Number(event.target.value))} className="w-full cursor-pointer" />
              <div className="mt-2 flex items-center justify-between text-xs text-slate">
                <span>$0</span>
                <span>$1,250</span>
                <span>$2,500+</span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="mb-4 text-xs font-semibold uppercase text-primary">Seating Capacity</h3>
              <div className="flex gap-2">
                <button type="button" aria-pressed={filters.seats === "2"} onClick={() => update("seats", filters.seats === "2" ? "" : "2")} className="flex-1 rounded-lg border border-primary/10 bg-canvas px-2 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-primary hover:text-white aria-pressed:bg-primary aria-pressed:text-white">2 Seats</button>
                <button type="button" aria-pressed={filters.seats === "4"} onClick={() => update("seats", filters.seats === "4" ? "" : "4")} className="flex-1 rounded-lg border border-primary/10 bg-canvas px-2 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-primary hover:text-white aria-pressed:bg-primary aria-pressed:text-white">4 Seats</button>
                <button type="button" aria-pressed={filters.seats === "5+"} onClick={() => update("seats", filters.seats === "5+" ? "" : "5+")} className="flex-1 rounded-lg border border-primary/10 bg-canvas px-2 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-primary hover:text-white aria-pressed:bg-primary aria-pressed:text-white">5+ Seats</button>
              </div>
            </div>

            <div className="rounded-xl border border-gold/40 bg-canvas p-4">
              <h3 className="font-heading text-sm font-bold text-primary">VIP Concierge</h3>
              <p className="mt-1.5 text-xs leading-6 text-slate">Need a rare configuration, bespoke track package, or multi-city cross-delivery?</p>
              <Link to="/contact" className="mt-3 inline-block text-xs font-semibold text-primary transition-colors hover:text-gold-ink">Speak with Fleet Master &rarr;</Link>
            </div>
          </aside>

          <div className="w-full min-w-0 flex-1">
            <section id="car-list" className="flex flex-wrap gap-6">
              {loading || error ? (
                <p role="status">{error || "Loading fleet…"}</p>
              ) : filtered.length === 0 ? (
                <p>No cars match these filters.</p>
              ) : (
                filtered.slice((current - 1) * 6, current * 6).map(car => (
                  <FleetCard key={car.slug} car={car} search={params.size ? "?" + params : ""} />
                ))
              )}
            </section>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-primary/10 pt-6 sm:flex-row">
              <p className="text-xs font-medium text-slate">
                Showing <span className="font-bold text-primary">{filtered.length ? (current - 1) * 6 + 1 : 0}–{Math.min(current * 6, filtered.length)}</span> of{" "}
                <span className="font-bold text-primary">{filtered.length}</span> vehicles
              </p>
              {pages > 1 && (
                <nav aria-label="Car pages" className="flex flex-wrap items-center gap-2">
                  <button type="button" aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)} className="h-9 w-9 rounded-lg border disabled:opacity-40">&larr;</button>
                  {Array.from({ length: pages }, (_, i) => (
                    <button key={i} type="button" aria-current={current === i + 1 ? "page" : undefined}
                      className="h-9 w-9 rounded-lg border border-primary/10 text-xs font-semibold aria-[current=page]:bg-primary aria-[current=page]:text-white"
                      onClick={() => setPage(i + 1)}>
                      {i + 1}
                    </button>
                  ))}
                  <button type="button" aria-label="Next page" disabled={current === pages} onClick={() => setPage(current + 1)} className="h-9 w-9 rounded-lg border disabled:opacity-40">&rarr;</button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 border-t border-primary/10 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 sm:px-6 py-12 md:flex-row lg:px-12">
          <div className="flex-1 rounded-xl border border-primary/10 bg-canvas p-6">
            <h3 className="font-heading text-base font-bold text-primary">
              Tarmac Meet &amp; Greet
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate">
              Direct handoff at private FBO airport ramps. Vehicle positioned steps away from your aircraft stairs.
            </p>
          </div>

          <div className="flex-1 rounded-xl border border-primary/10 bg-canvas p-6">
            <h3 className="font-heading text-base font-bold text-primary">
              Frictionless Check-In
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate">
              Enjoy a seamless rental experience with quick check-in and a smooth vehicle handover.
            </p>
          </div>

          <div className="flex-1 rounded-xl border border-primary/10 bg-canvas p-6">
            <h3 className="font-heading text-base font-bold text-primary">
              Full Mechanical Escort
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate">
              Dedicated technical support and vehicle assistance throughout your rental experience.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
