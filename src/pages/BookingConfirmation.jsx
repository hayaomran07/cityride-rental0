import { Check, Phone, CheckCircle, KeyRound, Clock } from "lucide-react";
import { Link, useParams } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
import { money } from "../components/FleetCard";

export default function BookingConfirmation() {
  const { id } = useParams();
  const { bookings } = useDemoAccount();
  const bookingDetails = bookings.find(booking => booking.id === id);

  if (!bookingDetails)
    return (
      <main className="p-8">
        Booking not found in this browser.{" "}
        <Link to="/my-bookings">My bookings →</Link>
      </main>
    );

  const { car, premium, extraDriver } = bookingDetails;
  const { days, rental, protection, extra: driver, fee: serviceFees, total } = bookingDetails.quote;
  const rate = car.dailyPrice;

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10">

        {/* confirmation Message */}

        <section className="rounded-lg border border-primary/10 bg-white p-4 sm:p-6 md:p-9 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-1 flex-col sm:flex-row items-start md:items-center gap-4 min-w-0">
                <span className="shrink-0 rounded-xl bg-primary text-gold w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                    <Check className="w-7 h-7" />
                </span>
                <div>
                    <p className="inline-block rounded bg-gold/20 px-2 py-1 text-xs font-semibold tracking-wider text-gold-ink">{bookingDetails.status}</p>
                    <h1 className="mt-2 text-2xl md:text-3xl font-bold font-[Manrope,Arial,sans-serif] tracking-tight">{bookingDetails.status === "Cancelled" ? "This booking has been cancelled." : "Your Booking Request Has Been Received."}</h1>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal">
                        Your demo request has been recorded. No payment has been taken.
                    </p>
                </div>
            </div>
            <div className="w-full lg:w-auto rounded bg-surface px-6 py-5 text-center">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">Customer Support</h2>
                <p className="mt-2 flex items-center justify-center gap-2 font-semibold"><Phone className="w-4 h-4 text-gold-ink" /> Phone: +970 599 564</p>
                <p className="mt-2 text-xs text-slate">Available 24/7</p>
            </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-5 items-start">
            <div className="lg:col-span-3 space-y-6 min-w-0">

                {/* Selected Car */}
                <section id="cars" className="overflow-hidden rounded-lg border border-primary/10 bg-white">
                    <div className="relative bg-primary text-white min-h-[256px] md:min-h-[384px]">
                        <img
                            id="carImage" src={car.imageUrl || undefined}
                            alt={car.name}
                            className="w-full h-64 md:h-96 object-cover" />

                        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                            <p id="carCategory" className="text-xs font-semibold tracking-wider text-gold">CITYRIDE RENTAL</p>
                            <h2 id="carName" className="mt-1 text-2xl font-bold font-[Manrope,Arial,sans-serif]">{car.name}</h2>
                            <p id="carModel" className="mt-1 text-sm text-white/80">{"Reservation " + bookingDetails.id}</p>
                            <p id="carRate" className="mt-2 text-sm font-semibold text-gold">{money(rate) + " / day"}</p>
                        </div>
                    </div>

                    <div id="carSpecs" className="grid grid-cols-[auto_1fr_1fr] sm:grid-cols-3 gap-1 sm:gap-2 bg-surface p-2 sm:p-4 text-center text-sm sm:text-base">
                        <div className="bg-white rounded px-1 py-3 sm:p-3">
                            <p className="text-xs font-semibold text-slate">DAYS</p>
                            <p id="carPower" className="mt-1 font-semibold">{days}</p>
                        </div>
                        <div className="bg-white rounded px-1 py-3 sm:p-3">
                            <p className="text-xs font-semibold text-slate">DRIVER</p>
                            <p id="carAcceleration" className="mt-1 font-semibold">{extraDriver ? "Additional" : "Primary"}</p>
                        </div>
                        <div className="bg-white rounded px-1 py-3 sm:p-3">
                            <p className="text-xs font-semibold text-slate">COVERAGE</p>
                            <p id="carEngine" className="mt-1 font-semibold">{premium ? "Premium" : "Standard"}</p>
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Included with Your Rental</h3>
                        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-charcoal">
                            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 shrink-0 text-gold-ink" /> Customer support</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 shrink-0 text-gold-ink" /> Flexible pickup and return options</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 shrink-0 text-gold-ink" /> Standard coverage</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 shrink-0 text-gold-ink" /> Vehicle assistance</li>
                        </ul>
                    </div>
                </section>

                {/* Steps */}
                <section className="rounded-lg border border-primary/10 bg-white p-6">
                    <h2 className="mb-5 text-xl font-semibold font-[Manrope,Arial,sans-serif]">Next Steps</h2>
                    <div className="ml-2 border-l-2 border-primary/10 pl-6 space-y-6">
                        <div className="relative">
                            <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-gold border-4 border-gold"></span>
                            <h3 className="text-sm font-semibold">Step 1: Booking Request Review</h3>
                            <p className="mt-1 text-sm leading-relaxed text-charcoal">Our team reviews your requested car and rental details.</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-surface-strong border-4 border-primary/10"></span>
                            <h3 className="text-sm font-semibold">Step 2: Confirm Your Details</h3>
                            <p className="mt-1 text-sm leading-relaxed text-charcoal">
                                You may be contacted to verify your driver's information
                                and schedule.
                            </p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-surface-strong border-4 border-primary/10"></span>
                            <h3 className="text-sm font-semibold">Step 3: Pickup Your Car</h3>
                            <p className="mt-1 text-sm leading-relaxed text-charcoal">
                                Once confirmed, collect the car at the agreed location and time.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <div className="lg:col-span-2 space-y-6 min-w-0">

                {/* Pickup and Return Details */}
                <section className="rounded-lg border border-primary/10 bg-white p-6">
                    <h2 className="mb-6 text-sm font-bold uppercase tracking-wider">Rental Logistics</h2>
                    <div className="flex items-start gap-3">
                        <KeyRound className="w-9 h-9 p-2 rounded bg-surface shrink-0" />
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-ink">Car Pickup</h3>
                            <p className="mt-2 text-sm font-medium">Date and Time: <span id="pickupDate">{bookingDetails.pickup.replace("T", " ")}</span></p>
                            <p className="mt-1 text-sm text-charcoal">Location: <span id="pickupLocation">{bookingDetails.location + " · " + bookingDetails.city}</span></p>
                        </div>
                    </div>
                    <div className="mt-6 flex items-start gap-3">
                        <CheckCircle className="w-9 h-9 p-2 rounded bg-surface shrink-0" />
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-ink">Car Return</h3>
                            <p className="mt-2 text-sm font-medium">Date and Time: <span id="returnDate">{bookingDetails.dropoff.replace("T", " ")}</span></p>
                            <p className="mt-1 text-sm text-charcoal">Location: <span id="returnLocation">{bookingDetails.endLocation}</span></p>
                        </div>
                    </div>
                    <div className="mt-6 rounded bg-surface p-4">
                        <h3 className="text-sm font-semibold">Pickup &amp; Return Information</h3>
                        <p id="tripNote" className="mt-2 text-xs leading-relaxed text-charcoal">{[bookingDetails.meetGreet && "Meet and greet requested.", bookingDetails.requests].filter(Boolean).join(" ")}</p>
                    </div>
                </section>

                {/* Rental Price */}
                <section id="summary" className="rounded-lg border border-primary/10 bg-white p-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider">Rental Price Summary</h2>
                    <p id="priceHeading" className="mt-2 text-xs text-slate">{days + " rental day(s)"}</p>

                    <table className="mt-5 w-full text-sm">
                        <thead className="text-xs text-slate">
                            <tr>
                                <th scope="col" className="text-left pb-3 font-medium">Description</th>
                                <th scope="col" className="text-right pb-3 font-medium">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="text-charcoal">
                            <tr>
                                <td className="py-2 pr-2" id="rentalLabel">{"Car Rental (" + days + " × " + money(rate) + ")"}</td>
                                <td className="py-2 text-right whitespace-nowrap text-primary" id="rentalPrice">{money(rental)}</td>
                            </tr>
                            <tr>
                                <td className="py-2 pr-2" id="protectionName">{premium ? "Premium Protection" : "Standard Coverage"}</td>
                                <td className="py-2 text-right whitespace-nowrap text-primary" id="protectionPrice">{money(protection)}</td>
                            </tr>
                            <tr id="driverRow" hidden={!driver}>
                                <td className="py-2 pr-2">Additional Driver</td>
                                <td id="driverPrice" className="py-2 text-right whitespace-nowrap text-primary">{money(driver)}</td>
                            </tr>
                            <tr>
                                <td className="py-2 pr-2">Service Fees</td>
                                <td className="py-2 text-right whitespace-nowrap text-primary">{money(serviceFees)}</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr className="bg-surface">
                                <th scope="row" className="rounded-l p-3 text-left font-semibold" id="totalLabel">Estimated Total</th>
                                <td className="rounded-r p-3 text-right whitespace-nowrap text-xl md:text-2xl font-bold font-[Manrope,Arial,sans-serif]"><strong id="totalPrice">{money(total)}</strong></td>
                            </tr>
                        </tfoot>
                    </table>


                    <p className="mt-5 rounded bg-surface-strong p-4 text-sm flex items-center gap-2"><Clock className="w-4 h-4 shrink-0 text-gold-ink" /> <span>Booking request status: <strong>{bookingDetails.status}</strong></span></p>
                </section>
            </div>
        </div>
        <Link to="/my-bookings" className="mt-6 inline-block rounded bg-gold px-5 py-3 font-semibold">View My Bookings</Link>
    </main>
  );
}
