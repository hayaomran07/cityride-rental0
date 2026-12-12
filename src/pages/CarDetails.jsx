import { useState } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router";
import useCars from "../hooks/useCars";
import FleetCard, {
  FavoriteButton,
  money,
  categories,
} from "../components/FleetCard";
import { priceTrip } from "../components/RentalSummary";
export default function CarDetails() {
  const { slug } = useParams(),
    { cars, loading, error } = useCars();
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
  const [params] = useSearchParams(),
    navigate = useNavigate();
  const images = [
    ...new Set(
      [
        car.imageUrl,
        ...(Array.isArray(car.galleryUrls) ? car.galleryUrls : []),
      ].filter(Boolean),
    ),
  ];
  const [photo, setPhoto] = useState(0),
    [pickup, setPickup] = useState(params.get("pickup") || ""),
    [dropoff, setDropoff] = useState(params.get("return") || "");
  const [message, setMessage] = useState("");
  const price = priceTrip(car.dailyPrice, pickup, dropoff);
  function reserve(e) {
    e.preventDefault();
    if ((pickup || dropoff) && (!price || new Date(pickup) <= new Date())) {
      setMessage(
        "Choose a future pickup and a later return, or leave both dates blank.",
      );
      return;
    }
    const next = new URLSearchParams(params);
    if (pickup) {
      next.set("pickup", pickup);
      next.set("return", dropoff);
    } else {
      next.delete("pickup");
      next.delete("return");
    }
    navigate("/booking/" + encodeURIComponent(car.slug) + "?" + next);
  }
  return (
    <main className="mx-auto max-w-[1440px] space-y-6 px-5 py-8 lg:px-12">
      <nav aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/cars">Our Cars</Link> / {car.name}
      </nav>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="min-w-0 lg:col-span-2">
          <p className="text-sm uppercase text-[#755A26]">
            {categories[car.category] || car.category}
          </p>
          <h1 className="my-2 font-heading text-4xl font-bold">{car.name}</h1>
          <p>{car.description}</p>
          <p className="mt-2 font-semibold text-[#755A26]">
            {money(car.dailyPrice)} / day
          </p>
          {images.length > 0 && (
            <>
              <img
                className="mt-4 aspect-[4/3] max-h-[620px] md:aspect-[2/1] w-full rounded-xl bg-primary object-cover"
                src={images[photo]}
                alt={car.name + " view " + (photo + 1)}
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {images.map((url, i) => (
                  <button
                    key={url}
                    aria-pressed={i === photo}
                    aria-label={"Show view " + (i + 1)}
                    onClick={() => setPhoto(i)}
                    className="rounded border-2 border-transparent aria-pressed:border-gold"
                  >
                    <img
                      className="h-14 w-20 rounded object-cover"
                      alt=""
                      src={url}
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
        <section className="min-w-0">
          <h2 className="font-heading text-2xl font-bold">Vehicle overview</h2>
          <dl className="my-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Object.entries({
              Year: car.year,
              Seats: car.seat,
              Transmission: car.transmission,
              Fuel: car.fuelType,
              Body: car.bodyStyle,
            })
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div className="rounded-lg border bg-white p-3" key={k}>
                  <dt className="text-sm text-slate">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
          </dl>
          <Link className="underline" to="/terms">
            Driver eligibility and rental terms
          </Link>
        </section>
        <aside className="self-start space-y-3 rounded-xl border bg-white p-5">
          <FavoriteButton car={car} />
          <p className="uppercase text-sm">Tier rate</p>
          <h2 className="text-2xl font-bold">{money(car.dailyPrice)} / day</h2>
          <form className="grid gap-3" onSubmit={reserve}>
            <label>
              Pickup date and time
              <input
                className="block w-full rounded border p-2"
                type="datetime-local"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </label>
            <label>
              Return date and time
              <input
                className="block w-full rounded border p-2"
                type="datetime-local"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
              />
            </label>
            {price && (
              <p>Estimated total with service fee: {money(price.total)}</p>
            )}
            <button className="rounded bg-gold p-3 font-bold">
              Book This Car →
            </button>
            <p role="alert">{message}</p>
          </form>
        </aside>
      </div>
      {related.length > 0 && (
        <section>
          <h2 className="mb-4 font-heading text-2xl font-bold">
            Explore More Driving Experiences
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((c) => (
              <FleetCard key={c.id} car={c} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
