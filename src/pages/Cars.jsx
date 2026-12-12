import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import FleetCard, { categories } from "../components/FleetCard";
import FleetIntro from "../components/FleetIntro";
import FleetServices from "../components/FleetServices";
import useCars from "../hooks/useCars";

export default function Cars() {
  const { cars, loading, error } = useCars();
  const [params, setParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    q: "",
    sort: "featured",
    seats: "",
    fuel: "",
    gear: "",
    price: 2500,
  });
  const category = params.get("category") || "";
  const fleet = cars.filter((c) => c.isBookable === true);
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
  const filtered = fleet.filter((c) => {
    const fuel = (c.fuelType || "").toLowerCase();
    const gear = (c.transmission || "").toLowerCase();
    return (
      (!category || category === c.category) &&
      c.name.toLowerCase().includes(filters.q.trim().toLowerCase()) &&
      c.dailyPrice <= filters.price &&
      (!filters.seats ||
        (filters.seats === "5+"
          ? c.seat >= 5
          : c.seat === Number(filters.seats))) &&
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
  const pages = Math.ceil(filtered.length / 6),
    current = Math.min(page, pages) || 1;
  function select(label, key, options) {
    return (
      <label className="block">
        {label}
        <select
          className="mt-1 block w-full rounded border p-2"
          value={filters[key]}
          onChange={(e) => update(key, e.target.value)}
        >
          {options.map(([v, t]) => (
            <option value={v} key={v}>
              {t}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <main>
      <FleetIntro count={fleet.length} />
      <div className="mx-auto max-w-[1440px] space-y-5 px-5 py-6 lg:px-12">
        <label className="block font-semibold">
          Search cars
          <input
            className="mt-2 block w-full rounded border bg-white p-3"
            placeholder="Search by model or make…"
            value={filters.q}
            onChange={(e) => update("q", e.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {Object.entries({ "": "All Cars", ...categories }).map(
            ([key, label]) => (
              <button
                key={key}
                aria-pressed={category === key}
                className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-white transition-colors duration-150 hover:bg-white/80"
                onClick={() => choose(key)}
              >
                {label}
              </button>
            ),
          )}
        </div>
        <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <aside className="space-y-4 self-start rounded-xl border bg-white p-5">
            <h2 className="font-heading text-xl font-bold">Filter Fleet</h2>
            {select("Sort by", "sort", [
              ["featured", "Featured"],
              ["low", "Price: low to high"],
              ["high", "Price: high to low"],
              ["newest", "Newest first"],
            ])}
            {select("Seating capacity", "seats", [
              ["", "Any"],
              ["2", "2 seats"],
              ["4", "4 seats"],
              ["5+", "5+ seats"],
            ])}
            {select("Fuel", "fuel", [
              ["", "Any"],
              ["gasoline", "Gasoline"],
              ["diesel", "Diesel"],
              ["hybrid", "Hybrid"],
              ["electric", "Electric"],
            ])}
            {select("Transmission", "gear", [
              ["", "Any"],
              ["auto", "Automatic"],
              ["manual", "Manual"],
            ])}
            <label className="block">
              Daily rate limit · ${filters.price}
              <input
                aria-label="Daily rate limit"
                className="w-full"
                type="range"
                min="0"
                max="2500"
                step="25"
                value={filters.price}
                onChange={(e) => update("price", Number(e.target.value))}
              />
            </label>
            <button
              className="underline"
              onClick={() => {
                setFilters({
                  q: "",
                  sort: "featured",
                  seats: "",
                  fuel: "",
                  gear: "",
                  price: 2500,
                });
                choose("");
              }}
            >
              Reset all
            </button>
            <p className="inline-flex items-center rounded bg-primary text-white px-4 py-2 transition-colors duration-150 hover:bg-primary/90 ">
              <Link to="/contact">Contact concierge →</Link>
            </p>
          </aside>
          <div>
            {loading || error ? (
              <p role="status">{error || "Loading fleet…"}</p>
            ) : (
              <>
                <p className="mb-3">{filtered.length} vehicles found</p>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.slice((current - 1) * 6, current * 6).map((car) => (
                    <FleetCard
                      key={car.id}
                      car={car}
                      search={params.size ? "?" + params : ""}
                    />
                  ))}
                </div>
                {!filtered.length && <p>No cars match these filters.</p>}
                {pages > 1 && (
                  <nav aria-label="Fleet pages" className="mt-4 flex gap-3">
                    {Array.from({ length: pages }, (_, i) => (
                      <button
                        key={i}
                        aria-current={current === i + 1 ? "page" : undefined}
                        className="rounded px-3 py-2 aria-[current=page]:bg-gold"
                        onClick={() => setPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <FleetServices />
    </main>
  );
}
