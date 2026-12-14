import { House, Verified, BookOpenCheck, ShieldCheck, PlaneTakeoff, ConciergeBell, Fingerprint, CircleCheck, Plane, Gauge, Quote, ArrowRight, Headset } from "lucide-react";
import { Link } from "react-router";
import useCars from "../hooks/useCars";

export default function About() {
  const { cars, loading, error } = useCars();
  const featuredCar = cars.find(car => car.slug === "aston-martin-dbx707");
  const featuredImage = featuredCar?.imageUrl;

  return (
    <main className="">
      <section aria-labelledby="hero-title" className="pt-10">
        <div className="mx-auto max-w-[1440px] mb-8 px-4 sm:px-6 lg:px-12 text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1">
            <Link
              to="/"
              className="flex items-center gap-1 transition-colors duration-300 hover:text-slate"
              ><House className="w-3 h-3 shrink-0 text-slate" />
              Home </Link><span aria-hidden="true" className="text-slate">&gt;</span
            ><b aria-current="page"> About Us</b>
          </nav>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-2">
              <p
                className="inline-flex items-center gap-2 rounded-full bg-gold px-2 py-1 text-[11px] font-bold uppercase tracking-wider"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-slate"
                >
                </span>
                The CityRide Standard
              </p>
              <h1
                id="hero-title"
                className="max-w-[680px] font-heading text-[32px] font-bold leading-[40px] tracking-tight lg:text-[48px] lg:leading-[56px]"
              >
                Driving Your Journey Forward.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-7">
                Founded in 2026, CityRide was born from a singular obsession: to
                eliminate the friction, indignity, and uncertainty of
                conventional car rental, replacing it with an autonomous,
                white-glove automotive experience.
              </p>
            </div>
          </div>
          <div className="relative mt-6 overflow-hidden rounded-lg bg-primary">
            <img
              id="About-car-image"
              src={featuredImage || undefined}
              alt={error || (loading ? "Loading…" : featuredCar?.name)}
              className="aspect-[4/3] max-h-[490px] w-full object-cover md:aspect-[16/9]"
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
                  Chassis spec 05 // Nablus Route 1
                </p>
                <h2 className="mt-1 font-heading text-xl font-bold">
                  Uncompromised Power. Pure Horizon.
                </h2>
              </div>
              <div className="flex items-end gap-2 ml-auto">
                <p
                  className="flex text-sm px-1 py-1 gap-1 bg-charcoal tracking-wider"
                >
                  <Verified className="w-5 h-5 shrink-0 text-gold" />
                  Verfied VIN Delivery Guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="standard-title" className="py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="max-w-[560px] text-left">
            <p
              className="text-xs font-semibold uppercase tracking-wider text-gold-ink"
            >
              Our Heritage & Purpose
            </p>

            <h2
              id="standard-title"
              className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[36px]"
            >
              The modern Standards of Mobility
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article
              className="flex flex-col gap-4 rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="inline-flex rounded bg-surface p-2">
                  <BookOpenCheck className="h-5 w-5"
                    aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading font-bold text-gold-ink">
                  Chapter 01
                </h3>
                <h3
                  className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[26px]"
                >
                  Our Origin
                </h3>
                <p className="mt-2 text-sm leading-6 text-charcoal">
                  Cityride was founded to dismantle the outdated car hire
                  archetype. For decades, discerning patrons faced opaque
                  terminal counters, misleading vehicle category assignments,
                  and lackluster fleet presentation. We established a
                  proprietary operational matrix: fully autonomous reservations,
                  physical inspection reports digitized prior to departure, and
                  total fleet equity ownership.<br />
                  <br />
                  Every key in our possession belongs to a certified,
                  factory-maintained chassis—never generic third-party
                  consignments.
                </p>
              </div>
              <p
                className="mt-auto flex items-center gap-2 rounded bg-surface p-4"
              >
                <ShieldCheck className="h-5 w-5 text-charcoal"
                  aria-hidden="true" />
                Zero Counter Queues. Guaranteed Ownership.
              </p>
            </article>

            <article
              className="flex flex-col gap-4 rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="inline-flex rounded bg-surface p-2">
                  <PlaneTakeoff className="h-5 w-5"
                    aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading font-bold text-gold-ink">
                  Chapter 02
                </h3>
                <h3
                  className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[26px]"
                >
                  The Mission
                </h3>
                <p className="mt-2 text-sm leading-6 text-charcoal">
                  Our mission is absolute synchronization with your schedule. We
                  deliver immaculate, track-ready sports machines and
                  chauffeur-grade prestige sedans straight to your airstrip
                  stairs, private oceanfront estate, or downtown penthouse
                  address.<br />
                  <br />
                  With a bespoke logistical protocol, your vehicle arrives at
                  optimal cabin climate, custom-configured infotainment
                  profiles, and fully fueled for the route ahead. Time is the
                  supreme luxury; our service ensures not a singular second is
                  wasted.
                </p>
              </div>

              <p
                className="mt-auto flex items-center gap-2 rounded bg-surface p-4"
              >
                <ConciergeBell className="h-5 w-5 text-gold-ink"
                  aria-hidden="true" />
                Bespoke Tarmac & Urban Penthouse Logistics
              </p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="foundations-title" className="bg-surface py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[560px] text-center">
            <p
              className="text-xs font-semibold uppercase tracking-wider text-gold-ink"
            >
              Our Service Architecture
            </p>

            <h2
              id="foundations-title"
              className="mt-2 font-heading text-[26px] font-bold tracking-tight md:text-[36px]"
            >
              The Three Foundations
            </h2>

            <p className="mt-2 text-center text-charcoal">
              Engineered to give discerning drivers autonomy, confidence, and
              supreme mechanical consistency.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article
              className="flex flex-col gap-4 rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <p
                  className="inline-flex items-center gap-2 rounded-lg bg-surface-strong px-3 py-3 text-[11px] font-bold uppercase tracking-wider"
                >
                  <Fingerprint className="h-5 w-5"
                    aria-hidden="true" />
                </p>
              </div>
              <p className="font-heading text-xs uppercase text-gold-ink">
                Pillar 01
              </p>
              <h3
                className="font-heading text-[26px] font-bold tracking-tight md:text-[26px]"
              >
                Guaranteed Specification
              </h3>
              <p className="text-sm leading-6 text-charcoal">
                You drive the exact make, model, color scheme, and trim package
                you reserved. We eliminate "or similar" excuses. What you select
                on screen is precisely what arrives at your curb.
              </p>
              <p
                className="mt-auto flex items-center gap-2 rounded text-xs bg-surface"
              >
                <CircleCheck className="h-5 w-5 text-gold-ink"
                  aria-hidden="true" />
                Exact VIN Binding
              </p>
            </article>

            <article
              className="flex flex-col gap-4 rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <p
                  className="inline-flex items-center gap-2 rounded-lg bg-surface-strong px-3 py-3 text-[11px] font-bold uppercase tracking-wider"
                >
                  <Plane className="h-5 w-5" aria-hidden="true" />
                </p>
              </div>
              <p className="font-heading text-xs uppercase text-gold-ink">
                Pillar 02
              </p>
              <h3
                className="font-heading text-[26px] font-bold tracking-tight md:text-[26px]"
              >
                White-Glove Tarmac Logistics
              </h3>
              <p className="text-sm leading-6 text-charcoal">
                Direct positioning to your private charter steps, FBO jet
                terminal, or boutique hotel suite. Zero shuttle queues, zero
                registration desks, and zero paperwork delays.
              </p>
              <p
                className="mt-auto flex items-center gap-2 rounded text-xs bg-surface"
              >
                <CircleCheck className="h-5 w-5 text-gold-ink"
                  aria-hidden="true" />
                Private Aviation Certified
              </p>
            </article>

            <article
              className="flex flex-col gap-4 rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded bg-surface p-2">
                <p
                  className="inline-flex items-center gap-2 rounded-lg bg-surface-strong px-3 py-3 text-[11px] font-bold uppercase tracking-wider"
                >
                  <Gauge className="h-5 w-5" aria-hidden="true" />
                </p>
              </div>

              <p className="font-heading text-xs uppercase text-gold-ink">
                Pillar 03
              </p>
              <h3
                className="font-heading text-[26px] font-bold tracking-tight md:text-[26px]"
              >
                Mechanical Excellence
              </h3>
              <p className="text-sm leading-6 text-charcoal">
                Every machine undergoes an exhaustive 80-point inspection and
                dynamometer diagnostic prior to key handoff. Fresh
                high-performance tire compounds and peak brake tolerances
                guaranteed.
              </p>
              <p
                className="mt-auto flex items-center gap-2 rounded text-xs bg-surface"
              >
                <CircleCheck className="h-5 w-5 text-gold-ink"
                  aria-hidden="true" />
                80-Point Dynamic Protocol
              </p>
            </article>
          </div>
        </div>
      </section>
      <section aria-labelledby="metrics-title" className="bg-white py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p
                className="text-xs font-semibold uppercase tracking-wider text-gold-ink uppercase"
              >
                Operational Metrics
              </p>
              <h2
                id="metrics-title"
                className="mt-auto font-heading text-[26px] font-bold tracking-tight md:text-[36px]"
              >
                Precision by the Numbers
              </h2>
            </div>
            <p
              className="flex items-center gap-1 text-sm font-heading text-charcoal lg:col-span-4 lg:justify-end"
            >
              Audited metrics reflective of our calendar-year deliveries across
              Street 25, Al-shohada Roundabout and Much more.
            </p>
          </div>
          <ol role="list" className="mt-auto grid gap-4 md:grid-cols-4">
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="mt-2 font-bold text-5xl text-primary">100%</p>
              <h3 className="mt-3 font-heading font-bold">
                Chassis Match Guarantee
              </h3>
              <small
                >Zero arbitrary substitute makes or unexpected package downgrade
                / downgrades.</small
              >
            </li>
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="mt-2 font-bold text-5xl text-primary">
                15<span className="text-3xl font-heading text-gold-ink">Min</span>
              </p>

              <h3 className="mt-2 font-heading font-bold">
                Average Curbside Handover
              </h3>
              <small>
                From aircraft touchdown or concierge call to key ignition
                verification.</small
              >
            </li>
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="mt-2 font-bold text-5xl text-primary">
                15<span className="text-3xl font-heading text-gold-ink"
                  >Flagships</span
                >
              </p>
              <h3 className="mt-2 font-heading font-bold">
                Curated Hypercar Allocations
              </h3>
              <small
                >Ultra-rare V12 grand tourers, mid-engine track cars, and
                extended chassis.</small
              >
            </li>
            <li
              className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="mt-2 font-heading text-5xl text-primary">
                4.98<span className="text-3xl text-gold-ink">/5.0</span>
              </p>
              <h3 className="mt-6 font-heading font-bold">
                Patron Satisfaction Rating
              </h3>
              <small
                >Calculated across 1,400+ successfully completed VIP
                reservations.</small
              >
            </li>
          </ol>
        </div>
      </section>
      <section aria-label="Closing quote" className="bg-primary py-12 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded bg-white/20"
          >
            <Quote className="h-8 w-8 text-gold"
              aria-hidden="true" />
          </div>
          <blockquote
            className="mt-5 font-heading text-2xl leading-snug md:text-[34px]"
          >
            “True Luxury is not merely the horsepower under your foot; it is
            having total control over your time and destination.”
          </blockquote>
          <p className="mt-5 uppercase font-bold text-gold">Rateb H. Fadel</p>
          <p className="text-sm text-canvas/75">Co-Founder,CityRide</p>
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/cars"
            className="inline-flex items-center justify-center bg-gold gap-1 px-12 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-gold-hover"
          >
            Explore our fleet
            <ArrowRight className="h-5 w-5 text-charcoal"
              aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-charcoal gap-1 px-12 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-slate"
          >
            Speak with a Concierge
            <Headset className="h-5 w-5 text-canvas"
              aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
