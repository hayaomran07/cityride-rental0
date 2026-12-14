import { useState } from "react";
import { Link } from "react-router";
import { reviewSamples } from "./reviewSamples";
import FleetPhoto from "../components/FleetPhoto";

const topics = [
  "All Reviews",
  "Vehicle Quality",
  "Booking Experience",
  "Customer Service",
];

export default function Reviews() {
  const [topic, setTopic] = useState("All Reviews");
  const [page, setPage] = useState(1);

  const reviews = reviewSamples;

  const filtered = reviews.filter(
    (r) => topic === "All Reviews" || r.category === topic
  );

  const pages = Math.ceil(filtered.length / 6);

  return (
    <main>
      <section className="pt-10">
        <div className="mx-auto px-5 md:px-8 lg:px-12">

          {/* Breadcrumb */}
          <p className="text-sm text-slate">
            <Link to="/">Home</Link> / Reviews
          </p>

          {/* Page Title */}
          <p className="mt-5 inline-block rounded-full bg-[#DAE3F3] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            • Patron Testimonials & Ratings
          </p>

          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight">
            Client Reviews
          </h1>

          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[#45474C]">
            Read authentic verified impressions from patrons who experienced
            our luxury fleet across Beverly Hills, Miami, and Manhattan.
          </p>

          {/* Rating Summary */}
          <section className="mt-8 grid gap-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-3">

            {/* Overall Rating */}
            <section>
              <p className="text-xs font-semibold uppercase">
                Overall Fleet Satisfaction
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                4.92{" "}
                <span className="text-xl font-normal text-slate">
                  / 5.0
                </span>
              </h2>

              <p className="mt-2 text-xl text-gold">
                ☆ ☆ ☆ ☆ ☆
              </p>

              <p className="mt-2 text-xs text-slate">
                Based on 1,420+ Verified Luxury Hires
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                <li>
                  <Link
                    to="/cars"
                    className="inline-block rounded bg-[#DAE3F3] px-4 py-3 text-sm font-semibold text-primary"
                  >
                    Explore Fleet →
                  </Link>
                </li>
              </ul>
            </section>

            {/* Rating Bars */}
            <section className="space-y-4">

              <section className="flex items-center gap-2 text-xs">
                <p>5 Stars</p>

                <p className="h-2 flex-1 rounded bg-gray-200">
                  <span className="block h-2 w-[91%] rounded bg-gold"></span>
                </p>

                <p>91%</p>
              </section>

              <section className="flex items-center gap-2 text-xs">
                <p>4 Stars</p>

                <p className="h-2 flex-1 rounded bg-gray-200">
                  <span className="block h-2 w-[7%] rounded bg-gold"></span>
                </p>

                <p>7%</p>
              </section>

              <section className="flex items-center gap-2 text-xs">
                <p>3 Stars</p>

                <p className="h-2 flex-1 rounded bg-gray-200">
                  <span className="block h-2 w-[2%] rounded bg-gold"></span>
                </p>

                <p>1.5%</p>
              </section>

              <section className="flex items-center gap-2 text-xs">
                <p>2 Stars</p>

                <p className="h-2 flex-1 rounded bg-gray-200">
                  <span className="block h-2 w-[1%] rounded bg-gold"></span>
                </p>

                <p>0.3%</p>
              </section>

              <section className="flex items-center gap-2 text-xs">
                <p>1 Star</p>

                <p className="h-2 flex-1 rounded bg-gray-200">
                  <span className="block h-2 w-[1%] rounded bg-gold"></span>
                </p>

                <p>0.2%</p>
              </section>

            </section>

            {/* Guarantees */}
            <section className="space-y-4 rounded-lg bg-[#DAE3F3] p-5">

              <article>
                <h2 className="font-bold">100%</h2>
                <p className="text-sm text-[#45474C]">
                  Chassis Match Guarantee
                </p>
              </article>

              <article>
                <h2 className="font-bold">99.8%</h2>
                <p className="text-sm text-[#45474C]">
                  On-Time FBO Delivery
                </p>
              </article>

              <article>
                <h2 className="font-bold">99.4%</h2>
                <p className="text-sm text-[#45474C]">
                  Concierge Satisfaction
                </p>
              </article>

            </section>
          </section>

          {/* Review Categories */}
          <nav
            className="mt-8 rounded-lg border border-gray-200 bg-white p-4"
            aria-label="Review categories"
          >
            <ul className="flex flex-wrap gap-2 text-xs">

              {topics.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => {
                      setTopic(t);
                      setPage(1);
                    }}
                    className={`inline-block rounded px-3 py-3 ${
                      topic === t
                        ? "bg-primary text-white"
                        : "bg-[#DAE3F3] text-primary"
                    }`}
                  >
                    {t === "All Reviews"
                      ? "All Reviews (1,420)"
                      : t === "Vehicle Quality"
                      ? "Vehicle Quality (840)"
                      : t === "Booking Experience"
                      ? "Booking Experience (380)"
                      : t}
                  </button>
                </li>
              ))}

            </ul>
          </nav>

          {/* Customer Reviews */}
          <section
            id="reviews-list"
            className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >

            {filtered
              .slice((page - 1) * 6, page * 6)
              .map((r) => (
                <article
                  key={r.id}
                  className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <header className="flex justify-between">
                    <section>
                      <h2 className="font-heading font-bold">
                        {r.name}
                      </h2>

                      <p className="mt-1 text-xs text-slate">
                        {r.date}
                      </p>
                    </section>

                    <p
                      className="text-gold"
                      aria-label={r.rating + " out of 5"}
                    >
                      {"☆".repeat(Number(r.rating))}
                    </p>
                  </header>

                  <p className="mt-3 text-xs font-semibold">
                    {r.vehicle}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-[#45474C]">
                    “{r.quote}”
                  </p>

                  <p className="mt-5 text-xs font-semibold text-[#755A26]">
                    ✧ VERIFIED RENTAL
                  </p>
                </article>
              ))}

          </section>

          {/* Page Numbers */}
          <nav className="mt-8" aria-label="Review pages">

            {pages > 1 && (
              <ul className="flex justify-center gap-2 text-sm">

                {Array.from({ length: pages }, (_, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => setPage(i + 1)}
                      className={`rounded px-3 py-2 ${
                        page === i + 1
                          ? "bg-primary text-white"
                          : "bg-white"
                      }`}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}

              </ul>
            )}

          </nav>

          {/* Service Images */}
          <section className="mt-8 grid gap-4 md:grid-cols-2">

            <article className="overflow-hidden rounded-lg bg-white shadow-sm">

              <FleetPhoto
                slug="porsche-911-gt3"
                className="h-56 w-full object-cover"
              />

              <section className="bg-primary p-5 text-white">

                <p className="text-xs font-semibold text-gold">
                  PRIVATE VILLA DELIVERY
                </p>

                <h2 className="mt-2 font-heading text-xl font-bold">
                  Discreet Architectural Integration
                </h2>

                <p className="mt-2 text-sm text-white/80">
                  White-glove arrival right to your private driveway.
                </p>

              </section>
            </article>

            <article className="overflow-hidden rounded-lg bg-white shadow-sm">

              <FleetPhoto
                slug="aston-martin-dbx707"
                className="h-56 w-full object-cover"
              />

              <section className="bg-primary p-5 text-white">

                <p className="text-xs font-semibold text-gold">
                  EXECUTIVE CHAUFFEUR GRADE
                </p>

                <h2 className="mt-2 font-heading text-xl font-bold">
                  First-Class Passenger Enclaves
                </h2>

                <p className="mt-2 text-sm text-white/80">
                  Comfortable and quiet journeys with our chauffeur service.
                </p>

              </section>
            </article>

          </section>

          {/* Reservation Banner */}
          <section className="mt-8 flex flex-col gap-6 rounded-lg bg-gradient-to-r from-primary to-charcoal p-6 text-white shadow-md lg:flex-row lg:items-center lg:justify-between">

            <section>

              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                Curated Grand Tours & Exotics
              </p>

              <h2 className="mt-2 font-heading text-2xl font-bold">
                Reserve Your Own Experience Today
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/80">
                Choose your rental dates and pickup location, or contact our
                team for help planning your trip.
              </p>

            </section>

            <ul className="flex flex-wrap gap-3">

              <li>
                <Link
                  to="/cars"
                  className="inline-block rounded bg-gold px-5 py-3 text-sm font-semibold text-primary"
                >
                  Explore The Fleet →
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="inline-block rounded bg-white px-5 py-3 text-sm font-semibold text-primary"
                >
                  Speak to Concierge
                </Link>
              </li>

            </ul>

          </section>

        </div>
      </section>
    </main>
  );
}