import AccountNav from "../components/AccountNav";
import { useState } from "react";
import { Link } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
import useCars from "../hooks/useCars";
import FleetCard from "../components/FleetCard";
export default function Favorites() {
  const { favorites } = useDemoAccount(),
    { cars, loading, error } = useCars();
  const [order, setOrder] = useState("new");
  const saved = favorites
    .map((s) => cars.find((c) => c.slug === s && c.isBookable === true))
    .filter(Boolean);
  if (order === "new") saved.reverse();
  return (
    <main className="account-layout mx-auto grid max-w-[1440px] gap-6 px-5 py-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <AccountNav />
      <div className="min-w-0 space-y-5">
        <p className="text-sm uppercase text-[#755A26]">
          Curated fleet shortlist
        </p>
        <h1 className="font-heading text-4xl font-bold">My Favorites</h1>
        <p>Your preferred vehicles, all in one place.</p>
        {loading || error ? (
          <p role="status">{error || "Loading saved vehicles…"}</p>
        ) : (
          <>
            <div className="flex flex-wrap justify-between gap-3 rounded-xl bg-primary p-4 text-white">
              <p>{saved.length} vehicles saved</p>
              <label>
                Sort by{" "}
                <select
                  className="rounded bg-white px-2 text-primary"
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                >
                  <option value="new">Recently added</option>
                  <option value="old">Oldest added</option>
                </select>
              </label>
            </div>
            {saved.length ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {saved.map((c) => (
                  <FleetCard car={c} key={c.id} />
                ))}
              </div>
            ) : (
              <p>Save a car using the heart on its fleet card.</p>
            )}
          </>
        )}
        <Link to="/cars" className="inline-block rounded bg-gold px-4 py-2">
          Browse Our Fleet →
        </Link>
      </div>
    </main>
  );
}
