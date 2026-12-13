import { CarFront, KeyRound, Receipt, ShieldCheck, Headset, Star } from "lucide-react";
import { useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import useCars from "../hooks/useCars";

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === "#Booking") {
      document.getElementById("Booking")?.scrollIntoView();
    }
  }, [location]);

  const { cars, loading, error } = useCars();
  const featuredCar = cars.find(car => car.slug === "porsche-911-gt3");
  const featuredImage = featuredCar?.homeImageUrl || featuredCar?.imageUrl;

  function handleBookingSubmit(event) {
    const form = event.currentTarget;
    const pickup = form.elements.namedItem("pickup");
    const dropoff = form.elements.namedItem("return");

    if (dropoff.valueAsNumber <= pickup.valueAsNumber) {
      event.preventDefault();
      dropoff.setCustomValidity("Choose a return time after your pickup time.");
      dropoff.reportValidity();
      return;
    }
    event.preventDefault();
    navigate("/cars?" + new URLSearchParams(new FormData(form)));
  }

  return (
    <main>
      <section aria-labelledby="hero-title" className="pt-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <p
            className="inline-flex items-center gap-2 rounded-full bg-surface-strong px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold">
            </span>
            The Pinnacle of Automotive Distinction.
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p
                className="text-xs font-medium uppercase tracking-wider text-gold-ink"
              >
                Bespoke Self-Drive &amp; Chauffeur
              </p>
              <h1
                id="hero-title"
                className="mt-2 max-w-[680px] font-heading text-[32px] font-bold leading-[40px] tracking-tight lg:text-[48px] lg:leading-[56px]"
              >
                Find the Perfect Car for Every Journey.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15px] leading-6 text-charcoal">
                Your journey. Your rules. Discover premium vehicles and doorstep
                delivery with CityRide.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/cars"
                  className="rounded bg-gold px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:bg-gold-hover"
                >
                  Explore Our Cars <span aria-hidden="true">→</span>
                </Link>

                <Link
                  to="/about"
                  className="rounded border border-primary/20 bg-white px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:border-primary"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="relative mt-6 overflow-hidden rounded-lg bg-primary">
            <img
              id="featured-car-image"
              src={featuredImage || undefined}
              alt={featuredCar?.name || ""}
              className="aspect-[4/3] min-h-64 max-h-[640px] w-full object-cover md:aspect-[16/9]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent"
            ></div>

            <div
              className="absolute inset-x-0 bottom-0 flex flex-wrap items-end gap-4 p-5 text-white"
            >
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  Most Rented
                </p>
                <h2
                  id="featured-car-name"
                  className="mt-1 font-heading text-2xl font-bold"
                >
                  {loading ? "Loading featured car…" : error || featuredCar?.name}
                </h2>
              </div>
              <div className="flex items-end gap-2 ml-auto">
                <p className="mt-1 text-sm">
                  <span id="featured-car-price">{featuredCar && "$" + featuredCar.dailyPrice}</span> / day
                </p>
                <Link
                  to="/cars/porsche-911-gt3"
                  className="rounded bg-gold px-5 py-3 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-gold-hover"
                >
                  Claim dates <span aria-hidden="true"></span>
                </Link>
              </div>
            </div>
          </div>
          <form
            id="Booking"
            onSubmit={handleBookingSubmit}
            method="get"
            className="mt-4 grid scroll-mt-24 grid-cols-1 gap-3 rounded-lg border border-primary/20 bg-white p-5 shadow-md md:grid-cols-2 xl:grid-cols-5"
          >
            <div>
              <label
                htmlFor="pickup-location"
                className="mb-1 block text-xs font-semibold"
              >
                Pickup Location
              </label>
              <input
                id="pickup-location"
                name="location"
                type="text"
                placeholder="Nablus, Palestine"
                required
                className="block h-12 w-full rounded border border-primary/20 bg-canvas px-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="pickup-time" className="mb-1 block text-xs font-semibold">
                Pickup Date &amp; Time
              </label>
              <input
                id="pickup-time"
                name="pickup"
                type="datetime-local"
                required
                className="block h-12 w-full rounded border border-primary/20 bg-canvas px-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="return-time" className="mb-1 block text-xs font-semibold">
                Return Date &amp; Time
              </label>
              <input
                id="return-time"
                onInput={event => event.currentTarget.setCustomValidity("")}
                name="return"
                type="datetime-local"
                required
                className="block h-12 w-full rounded border border-primary/20 bg-canvas px-3 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="vehicle-class"
                className="mb-1 block text-xs font-semibold"
              >
                Vehicle Class
              </label>
              <select
                id="vehicle-class"
                name="category"
                className="block h-12 w-full rounded border border-primary/20 bg-canvas px-3 text-sm"
              >
                <option value="">All Vehicle Classes</option>
                <option value="luxury">Luxury &amp; Premium</option>
                <option value="performance">Performance</option>
                <option value="exotic">Exotic</option>
                <option value="economy">Economy</option>
                <option value="suv">SUVs</option>
              </select>
            </div>

            <button
              type="submit"
              className="h-12 self-end rounded bg-gold px-4 text-sm font-semibold transition-colors duration-300 hover:bg-gold-hover md:col-span-2 xl:col-span-1"
            >
              Find Cars
            </button>
          </form>
          <div
            className="mt-24 flex flex-col gap-4 rounded-lg border border-primary/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/20 text-gold-ink"
              >
                <CarFront className="h-5 w-5"
                  aria-hidden="true" />
              </span>

              <div>
                <p className="font-heading font-bold">
                  Looking for a specific model?
                </p>
                <p className="mt-1 text-sm text-charcoal">
                  Explore the CityRide fleet to find the right car for your
                  trip.
                </p>
              </div>
            </div>

            <Link
              to="/cars"
              className="inline-flex items-center justify-center gap-2 rounded bg-surface-strong px-4 py-2 text-sm font-semibold transition-colors duration-300 hover:bg-primary/15"
            >
              View All 15 Cars <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="standards-title" className="py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[560px] text-center">
            <p
              className="text-xs font-semibold uppercase tracking-wider text-gold-ink"
            >
              Uncompromising Excellence
            </p>

            <h2
              id="standards-title"
              className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[36px]"
            >
              The Standards of CityRide
            </h2>

            <p className="mt-2 text-[15px] leading-6 text-charcoal">
              From doorstep pickup to dedicated support, we make every step of
              your rental simple.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <KeyRound className="h-5 w-5"
                  aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-heading font-bold">White-Glove Delivery</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal">
                Curbside delivery directly to private jet FBO terminals, luxury
                hotels, estates, or corporate headquarters.
              </p>
            </article>

            <article
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <Receipt className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-heading font-bold">Transparent Pricing</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal">
                No undisclosed concession fees or surprise surcharges.
                Complimentary 200 daily miles and comprehensive coverage.
              </p>
            </article>

            <article
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <ShieldCheck className="h-5 w-5"
                  aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-heading font-bold">Pristine Condition</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal">
                Rigorous 80-point certified mechanical audit, ceramic paint
                inspection, and surgical-grade interior sterilization.
              </p>
            </article>

            <article
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <Headset className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-heading font-bold">Dedicated Concierge</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal">
                Assigned senior automotive specialist reachable via direct
                mobile line or encrypted messaging 24/7.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="rental-process-title"
        className="bg-surface-strong py-12"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p
                className="text-xs font-semibold uppercase tracking-wider text-gold-ink"
              >
                Effortless Process
              </p>
              <h2
                id="rental-process-title"
                className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[36px]"
              >
                Three Minutes to the Open Road
              </h2>
            </div>
            <p className="text-[15px] leading-6 text-charcoal lg:col-span-4">
              Choose your car, set your rental dates, and arrange where you want
              to pick it up.
            </p>
          </div>
          <ol role="list" className="mt-6 grid gap-4 md:grid-cols-3">
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-gold"
              >
                1
              </span>

              <h3 className="mt-3 font-heading font-bold">Select Your Vehicle</h3>

              <p className="mt-2 text-sm leading-6 text-charcoal">
                Browse the CityRide fleet and compare rental prices and vehicle
                details before choosing a car.
              </p>

              <Link
                to="/cars"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink hover:underline"
              >
                Explore Our Cars <span aria-hidden="true">→</span>
              </Link>
            </li>
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-gold"
              >
                2
              </span>

              <h3 className="mt-3 font-heading font-bold">
                Choose Delivery & Dates
              </h3>

              <p className="mt-2 text-sm leading-6 text-charcoal">
                Select your tarmac coordinates, preferred hotel valet, or
                private residential driveway with bespoke scheduled arrival
                timing.
              </p>
            </li>
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-gold"
              >
                3
              </span>

              <h3 className="mt-3 font-heading font-bold">Drive Without Limits</h3>

              <p className="mt-2 text-sm leading-6 text-charcoal">
                A private concierge delivers your sanitized vehicle, conducts a
                60-second walkthrough, and hands over keys immediately.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section aria-labelledby="reviews-title" className="bg-white py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p
                className="text-xs font-semibold uppercase tracking-wider text-gold-ink"
              >
                client Validation
              </p>
              <h2
                id="reviews-title"
                className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[36px]"
              >
                The Words of Our Patrons
              </h2>
            </div>
            <p
              className="flex items-center gap-1 text-primary lg:col-span-4 lg:justify-end"
            >
              <Star className="h-4 w-4 text-gold"
                aria-hidden="true" /><Star className="h-4 w-4 text-gold"
                aria-hidden="true" /><Star className="h-4 w-4 text-gold"
                aria-hidden="true" /><Star className="h-4 w-4 text-gold"
                aria-hidden="true" /><Star className="h-4 w-4 text-gold"
                aria-hidden="true" />
              <b>4.98/5 (1,420+ Luxury Hires)</b>
            </p>
          </div>
        </div>
      </section>
      <ol role="list" className="mt-6 grid gap-4 md:grid-cols-3">
        <li
          className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <Link to="/reviews" className="block h-full">
          <div className="flex">
            <Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm leading-6 text-charcoal">
            "<i
              >CityRide met our flight on the tarmac at Van Nuys with the GT3
              running at ambient temperature. Zero desk paperwork, pure
              competence. There is simply no substitute.</i
            >"
          </p>
          <h3 className="mt-6 font-heading font-bold">Alexander Richter</h3>
          <small>Private Equity Partner • Beverly Hills</small>
          </Link>
        </li>
        <li
          className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <Link to="/reviews" className="block h-full">
          <div className="flex">
            <Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm leading-6 text-charcoal">
            "<i
              >The Maybach S 580 was flawless for our<br />
              corporate summit in Manhattan. Our driver <br />
              arrived 15 minutes early and handled multi-<br />stop logistics
              with absolute discretion.</i
            >"
          </p>
          <h3 className="mt-2 font-heading font-bold">Sophia Chen-Sterling</h3>
          <small>Chief Executive Officer • New York</small>
          </Link>
        </li>
        <li
          className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <Link to="/reviews" className="block h-full">
          <div className="flex">
            <Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" /><Star className="h-4 w-4 text-gold"
              aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm leading-6 text-charcoal">
            "<i
              >Took the Aston Martin DBX707 up the Pacific <br />
              Coast Highway. Car delivered spotless with <br />
              our child seat pre-installed and luggage pre-<br />stowed.
              Exemplary service.</i
            >"
          </p>
          <h3 className="mt-2 font-heading font-bold">David Vandenberg</h3>
          <small>Architectural Director • Zurich</small>
          </Link>
        </li>
      </ol>
      <section
        aria-labelledby="reservation-title"
        className="mx-auto max-w-[1440px] mt-6 px-4 pb-12 sm:px-6 lg:px-12"
      >
        <div
          className="flex flex-col gap-6 rounded-lg bg-gradient-to-r from-primary to-charcoal p-6 text-white shadow-md lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-[640px]">
            <h2
              id="reservation-title"
              className="font-heading text-2xl font-bold tracking-tight"
            >
              Ready to Experience Extraordinary Travel?
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/80">
              Choose your rental dates and pickup location, or contact our team
              for help planning your trip.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:shrink-0">
            <a
              href="#Booking"
              className="inline-flex items-center justify-center gap-2 rounded bg-gold px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-gold-hover"
            >
              Reserve Your Vehicle <span aria-hidden="true">→</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded bg-white px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-canvas"
            >
              Speak with a Concierge
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
