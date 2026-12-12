import { useState } from "react";
import { Link } from "react-router";
import AccountNav from "../components/AccountNav";
import { money } from "../components/FleetCard";
import useDemoAccount from "../hooks/useDemoAccount";
export default function MyBookings() {
  const { bookings, cancelBooking } = useDemoAccount(),
    [tab, setTab] = useState("Upcoming"),
    [confirm, setConfirm] = useState(null);
  const group = (b) =>
    b.status === "Cancelled"
      ? "Cancelled"
      : new Date(b.dropoff) <= new Date()
        ? "Past"
        : "Upcoming";
  const items = bookings.filter((b) => group(b) === tab);
  return (
    <main className="account-layout mx-auto grid max-w-[1440px] items-start gap-6 px-5 py-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <AccountNav />
      <div className="min-w-0 space-y-5">
        <p className="uppercase text-sm text-[#755A26]">CityRide client area</p>
        <h1 className="font-heading text-4xl font-bold">My Bookings</h1>
        <p>Manage your reservations and pickup details.</p>
        <div className="flex flex-wrap gap-2">
          {["Upcoming", "Past", "Cancelled"].map((t) => (
            <button
              aria-pressed={tab === t}
              className="rounded border px-4 py-2 aria-pressed:bg-primary aria-pressed:text-white transition-colors duration-150 aria-[pressed=false]:hover:bg-white/80"
              key={t}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        {!items.length && (
          <p>
            No {tab.toLowerCase()} bookings.{" "}
            <Link className="underline" to="/cars">
              Explore the fleet
            </Link>
          </p>
        )}
        {items.map((b) => (
          <article
            key={b.id}
            className="flow-root space-y-3 rounded-xl border bg-white p-5"
          >
            {b.car.imageUrl && (
              <img
                src={b.car.imageUrl}
                alt={b.car.name}
                className="float-none mb-3 aspect-video w-full rounded-lg object-cover md:float-left md:mr-6 md:w-2/5"
              />
            )}
            <p className="text-sm uppercase text-[#755A26]">{b.status}</p>
            <h2 className="font-heading text-2xl font-bold">{b.car.name}</h2>
            <p>
              {b.pickup.replace("T", " ")} — {b.dropoff.replace("T", " ")}
            </p>
            <p>
              {b.location} · {b.city} · {money(b.quote.total)}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link className="underline" to={"/booking-confirmation/" + b.id}>
                View reservation
              </Link>
              {tab === "Upcoming" && new Date(b.pickup) > new Date() && (
                <>
                  <Link
                    className="underline"
                    to={
                      "/booking/" + encodeURIComponent(b.slug) + "?edit=" + b.id
                    }
                  >
                    Modify itinerary
                  </Link>
                  <button onClick={() => setConfirm(b.id)}>
                    Cancel booking
                  </button>
                </>
              )}
            </div>
            {confirm === b.id && (
              <div className="flex flex-wrap gap-3">
                <p>Cancel this reservation?</p>
                <button
                  className="underline"
                  onClick={() => {
                    cancelBooking(b.id);
                    setConfirm(null);
                    setTab("Cancelled");
                  }}
                >
                  Yes, cancel
                </button>
                <button onClick={() => setConfirm(null)}>Keep booking</button>
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
