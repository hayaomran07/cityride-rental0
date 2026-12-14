// Lucide Icons
import { Headset, CalendarDays, MapPin, Gauge, CalendarClock, MessageSquare, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import AccountNav from "../components/AccountNav";
import { money } from "../components/FleetCard";
import useDemoAccount from "../hooks/useDemoAccount";
import useCars from "../hooks/useCars";

const date = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const time = (value) =>
  new Date(value).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

export default function MyBookings() {
  const { bookings, cancelBooking } = useDemoAccount();
  const { cars } = useCars();
  const [invoice, setInvoice] = useState(null);
  const [confirm, setConfirm] = useState(null);

  // Booking Tab Selection
  const [tab, setTab] = useState("Upcoming");
  const [now, setNow] = useState(Date.now);
  // Refresh actions at pickup and move completed trips to the archive.
  useEffect(() => {
    const changes = bookings
      .filter((booking) => booking.status !== "Cancelled")
      .flatMap((booking) => [Date.parse(booking.pickup), Date.parse(booking.dropoff)])
      .filter((t) => t > now);
    if (!changes.length) return;
    const delay = Math.min(Math.min(...changes) - Date.now(), 2147483647);
    const timer = setTimeout(() => setNow(Date.now()), Math.max(delay, 0));
    return () => clearTimeout(timer);
  }, [bookings, now]);

  const upcomingcards = [];
  const completedcards = [];
  const cancelled = [];

  for (let i = 0; i < bookings.length; i++) {
    const booking = bookings[i];

    if (booking.status === "Cancelled") {
      cancelled.push(booking);
    } else if (new Date(booking.dropoff).getTime() <= now) {
      completedcards.push(booking);
    } else {
      upcomingcards.push(booking);
    }
  }

  const sections = { Upcoming: upcomingcards, Completed: completedcards, Cancelled: cancelled };
  const items = sections[tab];
  const totaljourneys = upcomingcards.length + completedcards.length;

  function cancel(booking) {
    if (new Date(booking.pickup).getTime() <= Date.now()) return;
    cancelBooking(booking.id);
    selectTab("Cancelled");
  }

  function selectTab(name) {
    setConfirm(null);
    setInvoice(null);
    setTab(name);
  }

  function viewInvoice(id) {
    setInvoice(invoice === id ? null : id);
  }

  return (
    <AccountNav>
        <main className="mx-auto max-w-7xl px-4 py-7">

            {/* My Bookings Header */}
            <section className="grid xl:grid-cols-2 gap-6 items-center">

                {/* Page Title and Description */}
                <div>
                    <h1 id="page-title" className="text-3xl sm:text-4xl font-bold font-heading"> My Bookings</h1>

                    <p className="mt-3 text-sm text-charcoal/80"> Manage your current, upcoming, and past luxury reservations
                        with dedicated asset tracking and bespoke chauffeur dispatch. </p>
                </div>

                {/* Client Profile and Personal Concierge */}
                <section id="support" className="bg-white rounded-lg p-5 grid gap-3 sm:grid-cols-2 items-center">

                    {/* Client Name */}
                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary"><span
                                className="font-semibold text-gold">CR</span> </div>

                        <div>
                            <p className="text-sm font-semibold">CityRide Member</p>
                            <p className="mt-1 text-xs text-charcoal/80"> <span id="totaljourneys">{totaljourneys}</span> Total journeys.
                            </p>
                        </div>

                    </div>

                    {/* Personal Concierge */}
                    <div className="flex items-center gap-3 sm:border-l border-primary/10 sm:px-4">

                        <div className="shrink-0 rounded-xl bg-surface-strong p-2">
                            <Headset className="h-4 w-4" />
                        </div>

                        <div>
                            <p className="text-[10px] font-bold">PERSONAL CONCIERGE</p>
                            <p className="mt-1 text-xs text-charcoal/80"> <Link to="/contact">+970 599 564</Link> </p>
                        </div>

                    </div>

                </section>

            </section>

            <hr className="my-5" />

            {/* Booking Status Tabs */}
            <section className="my-6 sm:my-10 flex items-center">
                <nav className="rounded bg-primary/5 p-1">
                    <ul className="flex flex-wrap items-center gap-1">
                        <li>
                            <button type="button" aria-pressed={tab === "Upcoming"} onClick={() => selectTab("Upcoming")}
                                className="tab block rounded-sm aria-pressed:bg-white px-2 sm:px-3 py-2 text-xs min-[360px]:text-sm font-semibold">Upcoming</button>
                        </li>

                        <li>
                            <button type="button" aria-pressed={tab === "Completed"} onClick={() => selectTab("Completed")}
                                className="tab block rounded-sm aria-pressed:bg-white px-2 sm:px-3 py-2 text-xs min-[360px]:text-sm font-semibold">Completed</button>
                        </li>

                        <li>
                            <button type="button" aria-pressed={tab === "Cancelled"} onClick={() => selectTab("Cancelled")}
                                className="tab block rounded-sm aria-pressed:bg-white px-2 sm:px-3 py-2 text-xs min-[360px]:text-sm font-semibold">Cancelled</button>
                        </li>
                    </ul>
                </nav>
            </section>

            {/* Upcoming Booking */}
            {!items.length && <p>No {tab.toLowerCase()} bookings. <Link to="/cars" className="underline">Explore the fleet</Link></p>}

            {tab === "Upcoming" && items.length > 0 && (
                <section id="upcoming" className="space-y-4">
                    <h2 className="mb-4 text-[10px] font-bold tracking-wider text-gold-ink"> IMMEDIATE DEPLOYMENT</h2>

                    {items.map(booking => {
                        const car = cars.find(item => item.slug === booking.slug) || booking.car;
                        const editable = Date.parse(booking.pickup) > now;
                        const hours = (Date.parse(booking.dropoff) - Date.parse(booking.pickup)) / 3600000;

                        return (
                            <article key={booking.id}>
                                {/* Booking Card */}
                                <div className="flex flex-col md:flex-row rounded-xl bg-white md:min-h-[450px]">

                                    {/* Vehicle Photo */}
                                    <div className="relative h-56 md:h-auto md:w-2/5 shrink-0">
                                        <img src={car.imageUrl || booking.car.imageUrl || undefined} alt={booking.car.name} className="absolute top-0 left-0 w-full h-full object-cover rounded-t-xl md:rounded-tr-none md:rounded-l-xl" />
                                    </div>

                                    {/* Booking Details */}
                                    <section className="min-w-0 flex-1 p-4 sm:p-6">

                                        {/* Vehicle Name and Billing */}
                                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-primary/10 pb-3">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold font-heading"> {booking.car.name} </h3>

                                                <p className="mt-1 text-xs text-charcoal/80"> {[car.year, car.bodyStyle, car.seat && car.seat + " seats"].filter(Boolean).join(" · ")}</p>
                                            </div>

                                            <div className="shrink-0 text-right">
                                                <p className="text-[10px] font-bold tracking-wider">RENTAL TOTAL</p>
                                                <p className="mt-1 text-lg font-semibold"><span className="price_car_booking">{money(booking.quote.total)}</span>
                                                </p>
                                                <p className="mt-1 text-xs text-green-600">{booking.status}</p>
                                            </div>
                                        </div>

                                        {/* Booking Schedule and Logistics */}
                                        <div className="mt-5 grid sm:grid-cols-2 gap-3">

                                            {/* Handover Window */}
                                            <div className="rounded-sm bg-canvas p-4">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays className="h-4 w-4" />
                                                    <span className="text-[10px] font-bold tracking-wider">HANDOVER WINDOW</span>
                                                </div>

                                                <div className="mt-2 flex flex-col gap-1">
                                                    <span id={"pickup_date-" + booking.id} className="text-xs font-semibold"> {date(booking.pickup)} · {time(booking.pickup)}
                                                    </span>
                                                    <span id={"return_date-" + booking.id} className="text-xs text-charcoal/80">Until {date(booking.dropoff)} · {time(booking.dropoff)}
                                                    </span>
                                                    <span id={"booking_hours-" + booking.id} className="text-xs text-charcoal/80">({Number(hours.toFixed(2))}h)</span>
                                                </div>
                                            </div>

                                            {/* Arranged Logistics */}
                                            <div className="rounded-sm bg-canvas p-4">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-4 w-4" />
                                                    <span className="text-[10px] font-bold tracking-wider">ARRANGED LOGISTICS</span>
                                                </div>

                                                <div className="mt-2 flex flex-col gap-1">
                                                    <span id={"pickup_location-" + booking.id} className="text-xs font-semibold">{booking.location} · {booking.city}</span>
                                                    <span className="text-xs text-gold-ink">Return: {booking.endLocation || booking.location}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Vehicle Specifications */}
                                        <table className="mt-5 w-full table-fixed border border-primary/10 text-center">

                                            {/* Specification Names */}
                                            <thead>
                                                <tr className="text-[10px] sm:tracking-wider text-charcoal/80">
                                                    <th className="border-r border-primary/10 pt-3">YEAR</th>
                                                    <th className="border-r border-primary/10 pt-3">FUEL</th>
                                                    <th className="pt-3">TRANSMISSION</th>
                                                </tr>
                                            </thead>

                                            {/* Specification Values */}
                                            <tbody>
                                                <tr className="text-xs font-bold">
                                                    <td className="border-r border-primary/10 pb-3">
                                                        <span id={"ENGINE_car_booking-" + booking.id}>{car.year || "—"}</span>
                                                    </td>
                                                    <td className="border-r border-primary/10 pb-3">
                                                        <span id={"MPH_car_booking-" + booking.id}>{car.fuelType || "—"}</span>
                                                    </td>
                                                    <td className="pb-3">
                                                        <span id={"TRANSMISSION_car_booking-" + booking.id}>{car.transmission || "—"}</span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                        {/* Booking Actions */}
                                        <div className="mt-5 flex flex-wrap items-start gap-3 border-t border-primary/10 pt-3">
                                            {/* View Details and Telemetry */}
                                            <details>
                                                <summary
                                                    className="flex cursor-pointer items-center gap-2 rounded-sm bg-primary px-4 py-3 text-xs font-semibold text-white">
                                                    <Gauge className="h-4 w-4 text-gold" />
                                                    View Details
                                                </summary>
                                                <div className="mt-3 space-y-2 rounded-lg bg-canvas p-4 text-sm">
                                                    <p className="font-semibold">Car: <span
                                                            className="name_car_booking font-normal text-charcoal/80">{booking.car.name}</span> </p>
                                                    <p className="font-semibold">Pickup Date: <span
                                                            className="font-normal text-charcoal/80">{date(booking.pickup)}</span></p>
                                                    <p className="font-semibold">Return Date: <span
                                                            className="font-normal text-charcoal/80">{date(booking.dropoff)}</span></p>
                                                    <p className="font-semibold">Total Price: <span
                                                            className="price_car_booking font-normal text-green-600">{money(booking.quote.total)}</span></p>
                                                </div>
                                                <Link className="text-sm underline" to={"/booking-confirmation/" + booking.id}>View reservation</Link>
                                            </details>
                                            {/* Modify Itinerary Button */}
                                            {editable && <Link to={"/booking/" + encodeURIComponent(booking.slug) + "?edit=" + booking.id}
                                                className="flex items-center gap-2 rounded-sm bg-primary/5 px-4 py-3 text-xs font-semibold"><CalendarClock className="h-4 w-4" />Modify Itinerary</Link>}

                                            {/* Contact Concierge Button */}
                                            <div className="w-full flex flex-wrap gap-3">
                                                <Link to="/contact"
                                                    className="flex items-center gap-2 rounded-sm bg-primary/5 px-4 py-3 text-xs font-semibold"><MessageSquare className="h-4 w-4" />Contact Concierge</Link>
                                                {editable && <button type="button" className="text-xs font-semibold text-red-800" onClick={() => setConfirm(booking.id)}>Cancel booking</button>}
                                                {editable && confirm === booking.id && (
                                                    <div className="flex flex-wrap gap-3 text-sm">
                                                        <p>Cancel this reservation?</p>
                                                        <button className="underline text-red-800" onClick={() => cancel(booking)}>Yes, cancel</button>
                                                        <button onClick={() => setConfirm(null)}>Keep booking</button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </section>
                                </div>
                            </article>
                        );
                    })}
                </section>
            )}
            {/* Past Completed Itineraries */}
            {tab !== "Upcoming" && items.length > 0 && (
                <section id={tab.toLowerCase()} className="my-10">

                    {/* Completed Bookings Header */}
                    <div className="my-5 flex flex-wrap gap-2 items-center justify-between">
                        <h2 className="text-2xl font-semibold">Past Completed Itineraries</h2>
                        <p className="text-xs font-bold tracking-wider text-slate">ARCHIVE RECORD</p>
                    </div>

                    {/* Completed Booking Cards */}
                    <div className="space-y-2">

                        {items.map(booking => (
                            <article key={booking.id}>
                                {/* Mercedes-Maybach Booking */}
                                {/* Aston Martin Booking */}
                                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5">

                                    {/* Vehicle Photo and Booking Details */}
                                    <div className="flex min-w-0 items-center gap-4">

                                        <img src={booking.car.imageUrl || undefined} alt={booking.car.name} className="h-20 w-24 shrink-0 rounded-sm object-cover" />

                                        <div>

                                            {/* Vehicle Name and Booking Status */}
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-lg font-semibold">{booking.car.name}</h3>
                                                <span className="rounded-sm bg-surface-strong p-2 text-xs font-semibold">{tab.toUpperCase()}</span>
                                            </div>

                                            {/* Booking Reference, Dates, and Total */}
                                            <p className="mt-1 text-xs font-semibold tracking-wider text-slate">#{booking.id.slice(0, 8)} · {date(booking.pickup)} – {date(booking.dropoff)} ({booking.quote.days} days)</p>
                                            <p className="mt-2 text-sm font-medium">{money(booking.quote.total)} Total</p>

                                        </div>

                                    </div>

                                    {/* Invoice and Rebooking Buttons */}
                                    <div className="flex flex-wrap items-center gap-3">
                                        {tab === "Completed" && (
                                        <button type="button" aria-expanded={invoice === booking.id} onClick={() => viewInvoice(booking.id)}
                                            className="viewinvoice flex items-center gap-2 rounded-sm bg-surface-strong px-4 py-3 text-sm font-medium"><FileText className="h-4 w-4" />View Breakdown </button>
                                        )}
                                        <Link to={"/booking-confirmation/" + booking.id} className="text-sm underline">View reservation</Link>
                                        <Link to={"/booking/" + encodeURIComponent(booking.slug)}
                                            className="bookagain rounded-sm bg-gold px-4 py-3 text-sm font-semibold"> Book
                                            Again</Link>

                                    </div>

                                </div>
                                {invoice === booking.id && (
                                    <div className="bg-white p-5 text-sm">
                                        <p>Rental: {money(booking.quote.rental)} · Protection: {money(booking.quote.protection)}</p>
                                        <p>Extra driver: {money(booking.quote.extra)} · Service fees: {money(booking.quote.fee)}</p>
                                        <p>Total: {money(booking.quote.total)}</p>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>

                </section>
            )}
        </main>
    </AccountNav>
  );
}
