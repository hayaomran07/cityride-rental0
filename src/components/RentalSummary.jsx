import { money } from "./FleetCard";
export function priceTrip(
  rate,
  pickup,
  dropoff,
  premium = false,
  driver = false,
) {
  const days = Math.ceil((new Date(dropoff) - new Date(pickup)) / 86400000);
  if (!Number.isFinite(days) || days <= 0) return null;
  const rental = days * rate,
    protection = premium ? days * 45 : 0,
    extra = driver ? days * 25 : 0,
    fee = 75;
  return {
    days,
    rental,
    protection,
    extra,
    fee,
    total: rental + protection + extra + fee,
  };
}
export default function RentalSummary({
  car,
  quote,
  pickup,
  dropoff,
  location,
  returnLocation,
}) {
  return (
    <section className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="font-heading text-xl font-bold">Reservation Summary</h2>
      {car.imageUrl && (
        <img
          src={car.imageUrl}
          alt={car.name}
          className="aspect-video w-full rounded-lg object-cover"
        />
      )}
      <h3 className="font-semibold">
        {car.name} · {money(car.dailyPrice)} / day
      </h3>
      <p>
        Pickup: {location} {pickup?.replace("T", " ")}
      </p>
      <p>
        Return: {returnLocation} {dropoff?.replace("T", " ")}
      </p>
      {quote ? (
        <dl className="space-y-2 border-t pt-3">
          {[
            ["Car rental (" + quote.days + " days)", quote.rental],
            ["Protection", quote.protection],
            ["Additional driver", quote.extra],
            ["Service fee", quote.fee],
            ["Estimated total", quote.total],
          ].map(([label, amount]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt>{label}</dt>
              <dd>{money(amount)}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>Choose a pickup and a later return to see your estimate.</p>
      )}
    </section>
  );
}
