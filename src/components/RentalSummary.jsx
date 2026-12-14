import { MapPin, Headset } from "lucide-react";
import { money } from "./FleetCard";

// Calculate rental days
function rentalDays(pickup, dropoff) {
  const start = new Date(pickup);
  const end = new Date(dropoff);
  const day = 24 * 60 * 60 * 1000;
  const days = Math.ceil((end - start) / day);
  return days;
}

export function priceTrip(rate, pickup, dropoff, premium = false, extraDriver = false) {
  const days = rentalDays(pickup, dropoff);
  if (!Number.isFinite(days) || days <= 0) return null;

  // Get the daily rental price
  const rental = days * rate;
  let protection = 0;
  let driver = 0;
  const serviceFees = 75;

  // Protection price
  if (premium) {
    protection = days * 45;
  }

  // Additional driver price
  if (extraDriver) {
    driver = days * 25;
  }

  // Total price
  const total = rental + protection + driver + serviceFees;
  return { days, rental, protection, extra: driver, fee: serviceFees, total };
}

export default function RentalSummary({
  car,
  quote,
  pickup,
  dropoff,
  location,
  returnLocation,
}) {

  // Get the selected option text
  function selectedText(value) {
    if (value === "Office") return "Main Office";
    if (value === "Hotel") return "Hotel";
    return value || "Selected in the booking form";
  }

  // Display date and time
  function dateText(value) {
    return value.replace("T", " ").trim() || "Selected in the booking form";
  }

  return (
    <aside className="min-w-0 space-y-4">
        <section className="overflow-hidden rounded-lg bg-white border border-primary/10 shadow-sm">
            <div className="bg-primary p-6 text-white">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-gold">Reservation Summary</h2>
                {/* Selected car card */}
                <div id="carCard" className="mt-4 -mx-6">
                    <div className="relative overflow-hidden bg-charcoal">
                        {/* Display the selected car */}
                        <img id="carImage" src={car.imageUrl || undefined} alt={car.name} className="absolute inset-0 w-full h-full object-cover" />
                        <div className="relative min-h-[220px] flex flex-col justify-between p-4 bg-gradient-to-t from-primary via-primary/20 to-primary/30">
                            <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider">
                                <span id="cardCategory" className="rounded bg-primary px-2 py-1">{car.category}</span>
                                {/* Car model */}
                                <span id="cardModel" className="rounded bg-gold px-2 py-1 text-primary">{car.year}</span>
                            </div>
                            <div className="mt-20 flex flex-wrap items-end justify-between gap-2">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-wide text-gold">Selected Vehicle</p>
                                    <p id="cardName" className="mt-1 text-lg font-semibold">{car.name}</p>
                                </div>
                                <div className="text-right">
                                    {/* Daily rate label */}
                                    <p id="cardRateLabel" className="text-[10px] uppercase text-canvas/75">Daily Rate</p>
                                    <p className="mt-1 text-lg font-bold text-gold"><span id="cardRate">{money(car.dailyPrice)}</span> <span className="text-xs font-normal text-white">/ day</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Car specifications */}
                    <div className="grid grid-cols-2 min-[400px]:grid-cols-[auto_1fr_1.25fr] gap-1 bg-surface p-2 text-center text-primary">
                        <div className="bg-white rounded px-1 py-2">
                            <p className="text-[10px] font-semibold tracking-wide text-slate">SEATS</p>
                            <p id="cardPower" className="mt-1 text-sm font-semibold break-words">{car.seat}</p>
                        </div>
                        <div className="bg-white rounded px-1 py-2">
                            <p className="text-[10px] font-semibold tracking-wide text-slate">FUEL</p>
                            <p id="cardAcceleration" className="mt-1 text-sm font-semibold break-words">{car.fuelType}</p>
                        </div>
                        <div className="bg-white rounded px-1 py-2 max-[400px]:col-span-2">
                            <p className="text-[10px] font-semibold tracking-wide text-slate">TRANSMISSION</p>
                            <p id="cardEngine" className="mt-1 text-sm font-semibold break-words">{car.transmission}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-5 border-t border-white/15 pt-4 grid grid-cols-2 gap-3 text-xs text-canvas/75">
                    <p>Rental Service <span className="block mt-1 text-white font-semibold">CityRide</span></p>
                    <p>Customer Support <span className="block mt-1 text-white font-semibold">24/7</span></p>
                </div>
            </div>
            <div className="p-5 md:p-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider">Itinerary Summary</h3>
                <div className="mt-4 flex items-start gap-3 text-sm">
                    <MapPin className="w-8 h-8 p-2 bg-surface rounded-full shrink-0" />
                    <div>
                        <p className="font-medium">Pickup Location</p>
                        <p id="summaryPickup" className="text-slate text-xs mt-1">{selectedText(location)}</p>
                        <p className="mt-2 text-xs font-medium">Pickup Date</p>
                        <p id="summaryPickupDate" className="text-slate text-xs mt-1">{dateText(pickup)}</p>
                    </div>
                </div>
                <div className="mt-4 flex items-start gap-3 text-sm">
                    <MapPin className="w-8 h-8 p-2 bg-surface rounded-full shrink-0" />
                    <div>
                        <p className="font-medium">Return Location</p>
                        <p id="summaryReturn" className="text-slate text-xs mt-1">{selectedText(returnLocation)}</p>
                        <p className="mt-2 text-xs font-medium">Return Date</p>
                        <p id="summaryReturnDate" className="text-slate text-xs mt-1">{dateText(dropoff)}</p>
                    </div>
                </div>

                {/* Price information */}
                <h3 className="mt-6 border-t border-primary/10 pt-5 text-xs font-semibold uppercase tracking-wider">Price Breakdown</h3>
                <table className="w-full mt-3 text-sm">
                    <thead className="text-xs text-slate">
                        <tr><th className="text-left font-medium pb-2">Description</th><th className="text-right font-medium pb-2">Price</th></tr>
                    </thead>
                    <tbody className="text-charcoal/80">
                        <tr><td id="rentalDays" className="py-2">{quote ? "Car Rental (" + quote.days + " days)" : "Car Rental"}</td><td id="rentalPrice" className="text-right">{quote ? money(quote.rental) : "—"}</td></tr>
                        <tr><td id="protectionName" className="py-2">{quote?.protection ? "Premium Protection" : "Standard Coverage"}</td><td id="protectionPrice" className="text-right">{quote ? money(quote.protection) : "—"}</td></tr>
                        <tr id="driverRow" hidden={!quote?.extra}><td className="py-2">Additional Driver</td><td id="driverPrice" className="text-right">{quote && money(quote.extra)}</td></tr>
                        <tr><td className="py-2">Service Fees</td><td className="text-right">{quote ? money(quote.fee) : "—"}</td></tr>
                    </tbody>
                    <tfoot>
                        <tr className="border-t border-primary/10"><th className="pt-5 text-left font-semibold">Estimated Total</th><th id="totalPrice" className="pt-5 text-right text-2xl font-bold font-[Manrope,Arial,sans-serif]">{quote ? money(quote.total) : "—"}</th></tr>
                    </tfoot>
                </table>
                <p id="priceNote" className="mt-4 text-xs leading-relaxed text-slate">{!quote && "Select your rental dates to update the estimate."}</p>
            </div>
        </section>
        <section className="bg-primary rounded-lg p-5 text-white flex items-start gap-3">
            <Headset className="w-10 h-10 p-2 rounded bg-charcoal text-gold shrink-0" />
            <div>
                <h3 className="font-semibold text-sm">Need Help?</h3>
                <p className="mt-1 text-xs leading-relaxed text-canvas/75">Contact our team for assistance with your reservation.</p>
                <p className="mt-2 text-xs font-semibold text-gold">Phone: +970 599 564</p>
            </div>
        </section>
    </aside>
  );
}
