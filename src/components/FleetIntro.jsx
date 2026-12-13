import { Link } from "react-router";
export default function FleetIntro({ count }) {
  return (
    <section className="bg-primary px-6 py-8 text-white lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <nav className="mb-4">
          <ul className="flex items-center gap-2 text-xs text-canvas/75">
            <li>
              <Link to="/" className="transition-colors hover:text-gold">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                to="/cars"
                className="font-medium text-white transition-colors hover:text-gold"
              >
                Our Cars
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              FIND YOUR PERFECT RIDE
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
              Explore Our Fleet
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-canvas/75">
              Explore our diverse collection of vehicles, from luxury and
              performance cars to electric, hybrid, economy, and spacious SUVs.
              Find the perfect car for your journey with CityRide.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-lg border border-charcoal bg-charcoal px-5 py-3">
              <p className="text-xs font-semibold uppercase text-canvas/75">
                AVAILABLE NOW
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-white">
                {count} Vehicles
              </p>
            </div>
            <div className="rounded-lg border border-charcoal bg-charcoal px-5 py-3">
              <p className="text-xs font-semibold uppercase text-canvas/75">
                DELIVERY RADIUS
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-gold">
                VIP Worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
