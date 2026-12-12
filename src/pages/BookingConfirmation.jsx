import { Link, useParams } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
import { money } from "../components/FleetCard";
import { Check, CheckCircle, Clock, KeyRound, Phone } from "lucide-react";
export default function BookingConfirmation() {
  const { id } = useParams(),
    { bookings } = useDemoAccount();
  const b = bookings.find((item) => item.id === id);
  if (!b)
    return (
      <main className="p-8">
        Booking not found in this browser.{" "}
        <Link to="/my-bookings">My bookings →</Link>
      </main>
    );
  return (
    <>
      <main className="max-w-7xl mx-auto px-5 py-10">
        <section className="rounded-lg border border-gray-200 bg-white p-6 md:p-9 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-1 items-start md:items-center gap-4 min-w-0">
            <span className="shrink-0 rounded-xl bg-[#101827] text-[#D6B477] w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
              <Check className="w-7 h-7" aria-hidden="true" />
            </span>
            <div>
              <p className="inline-block rounded bg-[#FFDB9B]/40 px-2 py-1 text-xs font-semibold tracking-wider text-[#755A26]">
                {b.status}
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold">
                {b.status === "Cancelled"
                  ? "This booking has been cancelled."
                  : "Your Booking Request Has Been Received."}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#45474C]">
                Thank you for choosing CityRide. Your demo request has been
                recorded. In a live rental, the team would review the request
                before a reservation can be confirmed.
              </p>
            </div>
          </div>
          <div className="w-full lg:w-auto rounded bg-[#EFF4FF] px-6 py-5 text-center">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#45474C]">
              Customer Support
            </h2>
            <p className="mt-2 flex items-center justify-center gap-2 font-semibold">
              <Phone className="w-4 h-4 text-[#755A26]" aria-hidden="true" />{" "}
              Phone: +970 599 564
            </p>
            <p className="mt-2 text-xs text-[#727B89]">Available 24/7</p>
          </div>
        </section>
        <div className="mt-8 grid gap-6 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3 space-y-6 min-w-0">
            <section
              id="cars"
              className="overflow-hidden rounded-lg border border-gray-200 bg-white"
            >
              <div className="relative bg-[#101827] text-white min-h-[256px] md:min-h-[384px]">
                <img
                  src={b.car.imageUrl || undefined}
                  alt={b.car.name}
                  className="h-64 w-full object-cover md:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p
                    id="carCategory"
                    className="text-xs font-semibold tracking-wider text-[#D6B477]"
                  >
                    CITYRIDE RENTAL
                  </p>
                  <h2
                    id="carName"
                    className="mt-1 text-2xl font-bold font-[Manrope,Arial,sans-serif]"
                  >
                    {b.car.name}
                  </h2>

                  <p
                    id="carRate"
                    className="mt-2 text-sm font-semibold text-[#D6B477]"
                  >
                    {money(b.car.dailyPrice) + " / day"}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
                  Included with Your Rental
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-sm text-[#45474C]">
                  <li className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 shrink-0 text-[#755A26]"
                      aria-hidden="true"
                    />{" "}
                    Customer support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 shrink-0 text-[#755A26]"
                      aria-hidden="true"
                    />{" "}
                    Flexible pickup and return options
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 shrink-0 text-[#755A26]"
                      aria-hidden="true"
                    />{" "}
                    {b.premium ? "Premium protection" : "Standard coverage"}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 shrink-0 text-[#755A26]"
                      aria-hidden="true"
                    />{" "}
                    Vehicle assistance
                  </li>
                </ul>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-5 text-xl font-semibold font-[Manrope,Arial,sans-serif]">
                Next Steps
              </h2>
              <div className="ml-2 border-l-2 border-[#DAE3F3] pl-6 space-y-6">
                <div className="relative">
                  <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-[#D6B477] border-4 border-[#FFDB9B]"></span>
                  <h3 className="text-sm font-semibold">
                    Step 1: Booking Request Review
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#45474C]">
                    Our team reviews your requested car and rental details.
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-[#DAE3F3] border-4 border-[#EFF4FF]"></span>
                  <h3 className="text-sm font-semibold">
                    Step 2: Confirm Your Details
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#45474C]">
                    You may be contacted to verify your driver's information and
                    schedule.
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-[#DAE3F3] border-4 border-[#EFF4FF]"></span>
                  <h3 className="text-sm font-semibold">
                    Step 3: Pickup Your Car
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#45474C]">
                    Once confirmed, collect the car at the agreed location and
                    time.
                  </p>
                </div>
              </div>
            </section>
          </div>
          <div className="lg:col-span-2 space-y-6 min-w-0">
            <section className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-6 text-sm font-bold uppercase tracking-wider">
                Rental Logistics
              </h2>
              <div className="flex items-start gap-3">
                <KeyRound
                  className="w-9 h-9 p-2 rounded bg-[#EFF4FF] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#755A26]">
                    Car Pickup
                  </h3>
                  <p className="mt-2 text-sm font-medium">
                    Date and Time:{" "}
                    <span id="pickupDate">{b.pickup.replace("T", " ")}</span>
                  </p>
                  <p className="mt-1 text-sm text-[#45474C]">
                    Location:{" "}
                    <span id="pickupLocation">
                      {b.location + " · " + b.city}
                    </span>
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-3">
                <CheckCircle
                  className="w-9 h-9 p-2 rounded bg-[#EFF4FF] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#755A26]">
                    Car Return
                  </h3>
                  <p className="mt-2 text-sm font-medium">
                    Date and Time:{" "}
                    <span id="returnDate">{b.dropoff.replace("T", " ")}</span>
                  </p>
                  <p className="mt-1 text-sm text-[#45474C]">
                    Location: <span id="returnLocation">{b.endLocation}</span>
                  </p>
                </div>
              </div>
              <div className="mt-6 rounded bg-[#EFF4FF] p-4">
                <h3 className="text-sm font-semibold">
                  Pickup &amp; Return Information
                </h3>
                <p
                  id="tripNote"
                  className="mt-2 text-xs leading-relaxed text-[#45474C]"
                >
                  {[b.meetGreet && "Meet and greet requested.", b.requests]
                    .filter(Boolean)
                    .join(" ") || "Use My Bookings to review your itinerary."}
                </p>
              </div>
            </section>

            <section
              id="summary"
              className="rounded-lg border border-gray-200 bg-white p-6"
            >
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Rental Price Summary
              </h2>
              <p id="priceHeading" className="mt-2 text-xs text-[#727B89]">
                {"Reservation " + b.id}
              </p>
              <table className="mt-5 w-full text-sm">
                <thead className="text-xs text-[#727B89]">
                  <tr>
                    <th scope="col" className="text-left pb-3 font-medium">
                      Description
                    </th>
                    <th scope="col" className="text-right pb-3 font-medium">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[#45474C]">
                  <tr>
                    <td className="py-2 pr-2" id="rentalLabel">
                      {"Car rental · " + b.quote.days + " day(s)"}
                    </td>
                    <td
                      className="py-2 text-right whitespace-nowrap text-[#101827]"
                      id="rentalPrice"
                    >
                      {money(b.quote.rental)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2" id="protectionName">
                      {b.premium ? "Premium protection" : "Standard coverage"}
                    </td>
                    <td
                      className="py-2 text-right whitespace-nowrap text-[#101827]"
                      id="protectionPrice"
                    >
                      {money(b.quote.protection)}
                    </td>
                  </tr>
                  <tr id="driverRow">
                    <td className="py-2 pr-2">Additional Driver</td>
                    <td
                      id="driverPrice"
                      className="py-2 text-right whitespace-nowrap text-[#101827]"
                    >
                      {money(b.quote.extra)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2">Service Fees</td>
                    <td className="py-2 text-right whitespace-nowrap text-[#101827]">
                      {money(b.quote.fee)}
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="bg-[#EFF4FF]">
                    <th
                      scope="row"
                      className="rounded-l p-3 text-left font-semibold"
                      id="totalLabel"
                    >
                      Estimated total
                    </th>
                    <td className="rounded-r p-3 text-right whitespace-nowrap text-xl md:text-2xl font-bold font-[Manrope,Arial,sans-serif]">
                      <strong id="totalPrice">{money(b.quote.total)}</strong>
                    </td>
                  </tr>
                </tfoot>
              </table>

              <p className="mt-5 rounded bg-[#DAE3F3] p-4 text-sm flex items-center gap-2">
                <Clock
                  className="w-4 h-4 shrink-0 text-[#755A26]"
                  aria-hidden="true"
                />{" "}
                <span>
                  Booking request status: <strong>{b.status}</strong>
                </span>
              </p>
            </section>
          </div>
        </div>
        <Link
          to="/my-bookings"
          className="mt-6 inline-block rounded bg-gold px-5 py-3 font-semibold"
        >
          View My Bookings
        </Link>
      </main>
    </>
  );
}
