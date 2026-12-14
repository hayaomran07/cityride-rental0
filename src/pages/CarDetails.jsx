import { useState } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router";
import useCars from "../hooks/useCars";
import {
  FavoriteButton,
  money,
  categories,
} from "../components/FleetCard";
import { priceTrip } from "../components/RentalSummary";

export default function CarDetails() {
  const { slug } = useParams();
  const { cars, loading, error } = useCars();
  const car = cars.find((c) => c.slug === slug && c.isBookable === true);
  if (loading || error || !car)
    return (
      <main className="p-8" role="status">
        {error || (loading ? "Loading car…" : "This car is unavailable.")}{" "}
        <Link to="/cars">Browse fleet →</Link>
      </main>
    );
  return (
    <Details
      key={slug}
      car={car}
      related={cars
        .filter((c) => c.isBookable === true && c.slug !== slug)
        .slice(0, 3)}
    />
  );
}
function Details({ car, related }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const images = [
    ...new Set(
      [
        car.imageUrl,
        ...(Array.isArray(car.galleryUrls) ? car.galleryUrls : []),
      ].filter(Boolean),
    ),
  ];
  const [photo, setPhoto] = useState(0);
  const [pickupDate, setPickupDate] = useState(params.get("pickup") || "");
  const [returnDate, setReturnDate] = useState(params.get("return") || "");
  const [message, setMessage] = useState("");
  const price = priceTrip(car.dailyPrice, pickupDate, returnDate);

  function reserve(event) {
    event.preventDefault();
    if ((pickupDate || returnDate) && (!price || new Date(pickupDate) <= new Date())) {
      setMessage(
        "Choose a future pickup and a later return, or leave both dates blank.",
      );
      return;
    }
    const next = new URLSearchParams(params);
    if (pickupDate) {
      next.set("pickup", pickupDate);
      next.set("return", returnDate);
    } else {
      next.delete("pickup");
      next.delete("return");
    }
    navigate("/booking/" + encodeURIComponent(car.slug) + "?" + next);
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-8 lg:px-12">
      <nav className="mb-4">
        <ul className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate">
          <li><Link to="/" className="transition-colors hover:text-primary">Home &rarr;</Link></li>
          <li><Link to="/cars" className="transition-colors hover:text-primary">Our Cars &rarr;</Link></li>
          <li className="text-charcoal">{categories[car.category] || car.category} &rarr;</li>
          <li className="font-semibold text-primary">{car.name}</li>
        </ul>
      </nav>

      <section className="mb-5 flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-surface-strong px-3 py-1 text-xs font-bold text-primary">
          {car.bodyStyle}
        </span>
        <span className="rounded-full border border-primary/10 bg-white px-3 py-1 text-xs font-semibold text-charcoal">
          {car.year}
        </span>
        <span className="rounded-full border border-primary/10 bg-white px-3 py-1 text-xs font-semibold text-charcoal">
          {car.fuelType}
        </span>
      </section>

      <section className="mb-6 flex flex-col justify-between gap-4 border-b border-primary/10 pb-6 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <h1 className="font-heading text-3xl font-bold text-primary lg:text-4xl">
            {car.name}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate">
            {car.description}
          </p>
        </div>

        <div className="rounded-xl border border-primary/10 bg-white px-5 py-3">
          <p className="font-heading text-2xl font-bold text-primary">{money(car.dailyPrice)} / day</p>
          <p className="text-xs text-slate">200 Daily Miles Included</p>
        </div>
      </section>

      <section className="mb-8 space-y-3">
        <div className="relative overflow-hidden rounded-xl border border-primary/10 bg-primary">
          <img
            src={images[photo]}
            alt={car.name}
            id="main-car"
            className="aspect-[4/3] sm:aspect-video max-h-[460px] w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded bg-primary px-3 py-1 text-xs font-medium text-white">
            {car.name}
          </span>
          <div className="absolute right-3 top-3"><FavoriteButton car={car} /></div>
        </div>

        <div className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button type="button" key={image} aria-label={"Show view " + (index + 1)} aria-pressed={photo === index}
              onClick={() => setPhoto(index)} className="min-w-16 flex-1 rounded-lg aria-pressed:ring-2 aria-pressed:ring-gold">
              <img src={image} alt="" className="h-20 w-full rounded-lg border border-primary/10 object-cover md:h-24" />
            </button>
          ))}
        </div>
      </section>

      {car.slug === "porsche-911-gt3" && (
      <>
      <section className="mb-10 flex flex-wrap gap-4">
        <div className="min-w-[180px] flex-1 rounded-xl border border-primary/10 bg-white p-4">
          <h3 className="text-xs font-semibold text-slate">Engine</h3>
          <p className="mt-1 font-heading text-base font-bold text-primary">4.0L Boxer</p>
          <p className="mt-1 text-xs text-slate">NATURALLY ASPIRATED</p>
        </div>

        <div className="min-w-[180px] flex-1 rounded-xl border border-primary/10 bg-white p-4">
          <h3 className="text-xs font-semibold text-slate">Power Output</h3>
          <p className="mt-1 font-heading text-base font-bold text-primary">502 HP</p>
          <p className="mt-1 text-xs text-slate">@ 8,400 RPM REDLINE</p>
        </div>

        <div className="min-w-[180px] flex-1 rounded-xl border border-primary/10 bg-white p-4">
          <h3 className="text-xs font-semibold text-slate">Acceleration</h3>
          <p className="mt-1 font-heading text-base font-bold text-primary">3.2 sec</p>
          <p className="mt-1 text-xs text-slate">0 TO 60 MPH</p>
        </div>

        <div className="min-w-[180px] flex-1 rounded-xl border border-primary/10 bg-white p-4">
          <h3 className="text-xs font-semibold text-slate">Top Velocity</h3>
          <p className="mt-1 font-heading text-base font-bold text-primary">197 MPH</p>
          <p className="mt-1 text-xs text-slate">TRACK CALIBRATED</p>
        </div>

        <div className="min-w-[180px] flex-1 rounded-xl border border-primary/10 bg-white p-4">
          <h3 className="text-xs font-semibold text-slate">Gearbox</h3>
          <p className="mt-1 font-heading text-base font-bold text-primary">7-Speed PDK</p>
          <p className="mt-1 text-xs text-slate">DUAL-CLUTCH SPORT</p>
        </div>

        <div className="min-w-[180px] flex-1 rounded-xl border border-primary/10 bg-white p-4">
          <h3 className="text-xs font-semibold text-slate">Configuration</h3>
          <p className="mt-1 font-heading text-base font-bold text-primary">2 Seats</p>
          <p className="mt-1 text-xs text-slate">LUGGAGE: 1L + 2 WKND</p>
        </div>
      </section>

      </>
      )}
      <div className="flex flex-col items-start gap-8 lg:flex-row">
        <div className="w-full min-w-0 space-y-8 lg:flex-[2]">
          {car.slug === "porsche-911-gt3" ? (
          <>
          <section className="rounded-xl border border-primary/10 bg-white p-6">
            <h2 className="font-heading text-xl font-bold text-primary">
              The Purest Expression of Naturally Aspirated Power
            </h2>
            <p className="mt-4 text-sm leading-7 text-charcoal">
              The 992-generation Porsche 911 GT3 delivers an uncompromising distillation of genuine factory motorsport pedigree, refined for legal tarmac dominance. At its mechanical heart rests a high-revving 4.0-liter naturally aspirated flat-six developed alongside the GT3 Cup race car, howling with orchestral clarity all the way to a dizzying 9,000 RPM ceiling.
            </p>
            <p className="mt-3 text-sm leading-7 text-charcoal">
              Up front, double-wishbone front suspension derived directly from the Le Mans-winning 911 RSR provides razor-sharp turn-in authority and unwavering mid-corner poise. Together with rear-axle steering and active aerodynamic swan-neck rear wing generating up to 150% more downforce than its predecessor, the 992 GT3 remains intuitive, balanced, and remarkably compliant for coastal cruising or canyon-carved sprints.
            </p>
          </section>

          <section className="rounded-xl border border-primary/10 bg-white p-6">
            <h2 className="mb-4 font-heading text-lg font-bold text-primary">
              Detailed Engineering Specifications
            </h2>
            <table className="w-full border-collapse text-left text-xs max-sm:[&_tr]:grid max-sm:[&_tr]:grid-cols-2 max-sm:[&_td]:min-w-0">
              <tbody>
              <tr className="border-b border-primary/5">
                <td className="py-3 pr-3 font-medium text-slate">Displacement</td>
                <td className="py-3 pr-4 font-semibold text-primary">3,996 cc Flat-6</td>
                <td className="py-3 pr-3 font-medium text-slate">Drivetrain</td>
                <td className="py-3 font-semibold text-primary">RWD w/ Rear-Steer</td>
              </tr>
              <tr className="border-b border-primary/5">
                <td className="py-3 pr-3 font-medium text-slate">Aspiration</td>
                <td className="py-3 pr-4 font-semibold text-primary">Naturally Aspirated</td>
                <td className="py-3 pr-3 font-medium text-slate">Curb Weight</td>
                <td className="py-3 font-semibold text-primary">3,164 lbs (Lightweight Glass)</td>
              </tr>
              <tr className="border-b border-primary/5">
                <td className="py-3 pr-3 font-medium text-slate">Horsepower</td>
                <td className="py-3 pr-4 font-semibold text-primary">502 HP @ 8,400 RPM</td>
                <td className="py-3 pr-3 font-medium text-slate">Front Brakes</td>
                <td className="py-3 font-semibold text-primary">410mm Carbon Ceramic (PCCB)</td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-medium text-slate">Torque</td>
                <td className="py-3 pr-4 font-semibold text-primary">346 lb-ft @ 6,100 RPM</td>
                <td className="py-3 pr-3 font-medium text-slate">Exhaust System</td>
                <td className="py-3 font-semibold text-primary">Sport Lightweight Titanium</td>
              </tr>
              </tbody>
            </table>
          </section>

          <section className="rounded-xl border border-primary/10 bg-white p-6">
            <h2 className="mb-4 font-heading text-lg font-bold text-primary">
              Included Vehicle Amenities &amp; Services
            </h2>

            <div className="flex flex-wrap gap-4">
              <div className="min-w-0 basis-[220px] flex-1 rounded-lg border border-primary/10 bg-canvas p-4">
                <h3 className="font-heading text-sm font-bold text-primary">
                  Porsche Ceramic Brakes (PCCB)
                </h3>
                <p className="mt-1 text-xs leading-6 text-slate">
                  Fade-free thermal braking performance with lightweight cross-drilled rotors.
                </p>
              </div>

              <div className="min-w-0 basis-[220px] flex-1 rounded-lg border border-primary/10 bg-canvas p-4">
                <h3 className="font-heading text-sm font-bold text-primary">
                  BOSE&reg; Surround Audio
                </h3>
                <p className="mt-1 text-xs leading-6 text-slate">
                  Acoustically tuned cabin dynamics with Apple CarPlay &amp; wireless Android Auto.
                </p>
              </div>

              <div className="min-w-0 basis-[220px] flex-1 rounded-lg border border-primary/10 bg-canvas p-4">
                <h3 className="font-heading text-sm font-bold text-primary">
                  White-Glove Airport Delivery
                </h3>
                <p className="mt-1 text-xs leading-6 text-slate">
                  Curbside handover at VIP FBO private aviation terminals or luxury hotel suites.
                </p>
              </div>

              <div className="min-w-0 basis-[220px] flex-1 rounded-lg border border-primary/10 bg-canvas p-4">
                <h3 className="font-heading text-sm font-bold text-primary">
                  Porsche Track Precision App
                </h3>
                <p className="mt-1 text-xs leading-6 text-slate">
                  Pre-configured telemetry and lap recording display on the PCM central console.
                </p>
              </div>
            </div>
          </section>

          </>
          ) : (
          <section className="rounded-xl border border-primary/10 bg-white p-6">
            <h2 className="mb-4 font-heading text-lg font-bold text-primary">Detailed Engineering Specifications</h2>
            <table className="w-full text-left text-sm"><tbody>
              <tr className="border-b border-primary/5"><th className="p-2">Year</th><td className="p-2">{car.year}</td></tr>
              <tr className="border-b border-primary/5"><th className="p-2">Seats</th><td className="p-2">{car.seat}</td></tr>
              <tr className="border-b border-primary/5"><th className="p-2">Fuel</th><td className="p-2">{car.fuelType}</td></tr>
              <tr className="border-b border-primary/5"><th className="p-2">Gearbox</th><td className="p-2">{car.transmission}</td></tr>
              <tr className="border-b border-primary/5"><th className="p-2">Configuration</th><td className="p-2">{car.bodyStyle}</td></tr>
            </tbody></table>
          </section>
          )}
          <section className="rounded-xl border border-primary/10 bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-primary">
              Driver Eligibility &amp; Requirements
            </h2>

            <p className="mt-2 text-xs text-slate">
              To safeguard our performance fleet, each client reservation adheres to strict protocol:
            </p>

            <div className="mt-4 space-y-3 text-xs text-charcoal">
              <div className="rounded-lg border border-primary/5 bg-canvas p-3">
                <p>Minimum age of {Number(car.minimumAge) || 25} years with minimum 3 years licensed driving experience.</p>
              </div>

              <div className="rounded-lg border border-primary/5 bg-canvas p-3">
                <p>Valid US driver's license or active International Driving Permit (IDP) accompanied by passport.</p>
              </div>

              <div className="rounded-lg border border-primary/5 bg-canvas p-3">
                <p>Refundable security hold ($3,500) authorized on a major credit card at departure handover.</p>
              </div>

              <div className="rounded-lg border border-primary/5 bg-canvas p-3">
                <p>Proof of transferable full-coverage comprehensive &amp; collision automotive policy.</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="w-full min-w-0 rounded-xl border border-primary/10 bg-white p-4 sm:p-6 lg:w-96 lg:shrink-0">
          <div className="flex items-start justify-between border-b border-primary/5 pb-4">
            <div>
              <h2 className="text-xs font-bold text-slate">TIER RATE</h2>
              <p className="mt-1 font-heading text-2xl font-bold text-primary">{money(car.dailyPrice)} / day</p>
            </div>
            <div className="text-right">
              <h3 className="text-xs font-bold text-primary">INSTANT RESERVE</h3>
              <p className="mt-1 text-xs text-slate">200 Daily Miles Included</p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <h4 className="font-semibold text-primary">Pickup &amp; Delivery Location</h4>
              <p className="font-semibold text-gold-ink">FREE VALET</p>
            </div>
            <div className="mt-2 rounded-lg border border-primary/10 bg-canvas p-3 text-xs text-charcoal">
              <p>{params.get("location") || "Choose a location when booking"}</p>
            </div>
          </div>

          <form onSubmit={reserve}>
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex-1">
              <label htmlFor="pickup-date" className="block text-xs font-semibold text-primary">
                Pickup Date
              </label>
              <input
                type="datetime-local"
                id="pickup-date"
                value={pickupDate} onChange={event => setPickupDate(event.target.value)}
                className="mt-1 block h-10 w-full rounded-lg border border-primary/10 bg-canvas px-3 text-xs text-primary"
              />
            </div>

            <div className="flex-1">
              <label htmlFor="return-date" className="block text-xs font-semibold text-primary">
                Return Date
              </label>
              <input
                type="datetime-local"
                id="return-date"
                value={returnDate} onChange={event => setReturnDate(event.target.value)}
                className="mt-1 block h-10 w-full rounded-lg border border-primary/10 bg-canvas px-3 text-xs text-primary"
              />
            </div>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-primary/5 pt-4 text-xs">
            <div className="flex items-center justify-between">
              <p className="text-charcoal">{price?.days || 0} Days &times; {money(car.dailyPrice)}</p>
              <p className="font-semibold text-primary">{price ? money(price.rental) : "—"}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-charcoal">VIP Concierge Handover</p>
              <p className="font-semibold text-primary">COMPLIMENTARY</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-charcoal">Service Fees</p>
              <p className="font-semibold text-primary">{price ? money(price.fee) : "—"}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-charcoal">Standard Coverage</p>
              <p className="font-semibold text-primary">INCLUDED</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-primary/10 pt-4">
            <div>
              <h3 className="font-heading text-sm font-bold text-primary">Estimated Total</h3>
              <p className="text-xs text-slate">BEFORE OPTIONAL EXTRAS</p>
            </div>
            <p className="font-heading text-xl font-bold text-primary">{price ? money(price.total) : "—"}</p>
          </div>

          <button type="submit"
            className="mt-5 block w-full rounded-lg bg-gold px-4 py-3 text-center text-sm font-semibold text-primary transition-colors hover:bg-gold-hover"
          >
            Book This Car &rarr;
          </button>
          <p role="status" className="text-sm text-red-700">{message}</p>
          </form>

          <p className="mt-2 text-center text-xs text-slate">
            HOLD AUTHORIZATION FINALIZED UPON ARRIVAL INSPECTION
          </p>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-primary/5 pt-4 text-center">
            <div className="flex-1 rounded-lg border border-primary/5 bg-canvas p-2">
              <h4 className="text-xs font-bold text-primary">INSTANT</h4>
              <p className="mt-1 text-xs text-slate">Confirmation</p>
            </div>

            <div className="flex-1 rounded-lg border border-primary/5 bg-canvas p-2">
              <h4 className="text-xs font-bold text-primary">FREE CANCEL</h4>
              <p className="mt-1 text-xs text-slate">Up to 48h Prior</p>
            </div>

            <div className="flex-1 rounded-lg border border-primary/5 bg-canvas p-2">
              <h4 className="text-xs font-bold text-primary">24/7 VIP</h4>
              <p className="mt-1 text-xs text-slate">Roadside Rescue</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-primary p-4 text-white">
            <div>
              <p className="text-xs text-canvas/75">Prefer to book via phone?</p>
              <p className="mt-1 text-xs font-semibold text-white">
                VIP Private Desk: +970 599 564
              </p>
            </div>
            <a
              href="tel:+970599564"
              className="rounded-lg bg-charcoal px-3 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold-hover hover:text-primary"
            >
              Call
            </a>
          </div>
        </aside>
      </div>

      <section className="mt-12 border-t border-primary/10 pt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-gold-ink">CURATED ALTERNATIVES</p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-primary">
              Explore More Driving Experiences
            </h2>
          </div>
          <Link to="/cars" className="text-xs font-semibold text-primary transition-colors hover:underline">
            View Complete Fleet &rarr;
          </Link>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          {related.map(other => (
            <div key={other.slug} className="flex min-w-0 flex-1 flex-col justify-between rounded-xl border border-primary/10 bg-white p-5">
              <div>
                <p className="text-xs font-bold text-gold-ink">{categories[other.category] || other.category}</p>
                <img
                  src={other.imageUrl}
                  alt={other.name}
                  className="mt-2 h-44 w-full rounded-lg object-cover"
                />
                <h3 className="mt-3 font-heading text-lg font-bold text-primary">{other.name}</h3>
                <p className="mt-1 font-heading text-sm font-bold text-primary">{money(other.dailyPrice)} / day</p>
                <p className="mt-2 text-xs leading-6 text-slate">
                  {other.description}
                </p>
                <table className="mt-3 w-full border-y border-primary/5 text-center text-xs">
                  <tbody><tr>
                    <td className="py-1 font-semibold text-primary">{other.year}</td>
                    <td className="py-1 font-semibold text-primary">{other.seat}</td>
                    <td className="py-1 font-semibold text-primary">{other.bodyStyle}</td>
                  </tr>
                  <tr>
                    <td className="py-1 text-slate">YEAR</td>
                    <td className="py-1 text-slate">SEATS</td>
                    <td className="py-1 text-slate">BODY</td>
                  </tr>
                </tbody></table>
              </div>
              <Link to={"/cars/" + encodeURIComponent(other.slug) + (params.size ? "?" + params : "")}
                className="mt-4 block rounded-lg bg-primary px-4 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-charcoal"
              >
                View Details &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
