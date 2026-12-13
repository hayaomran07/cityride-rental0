import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { reviewSamples } from "./reviewSamples";
import FleetPhoto from "../components/FleetPhoto";
import { ReviewSummary, ReviewForm, topics } from "../components/ReviewTools";
import useDemoAccount from "../hooks/useDemoAccount";
export default function Reviews() {
  const { signedIn } = useDemoAccount(),
    navigate = useNavigate();
  const [local, setLocal] = useState(() =>
    JSON.parse(localStorage.getItem("cityride.demo.reviews") || "[]"),
  );
  const [topic, setTopic] = useState("All Reviews"),
    [page, setPage] = useState(1),
    [open, setOpen] = useState(
      () => window.location.hash === "#write" && signedIn,
    );
  const reviews = [...local, ...reviewSamples],
    filtered = reviews.filter(
      (r) => topic === "All Reviews" || r.category === topic,
    ),
    pages = Math.ceil(filtered.length / 6);
  function write() {
    if (!signedIn) {
      navigate("/login", { state: { from: "/reviews#write" } });
      return;
    }
    setOpen(true);
  }
  function add(r) {
    const all = [
      r,
      ...JSON.parse(localStorage.getItem("cityride.demo.reviews") || "[]"),
    ];
    localStorage.setItem("cityride.demo.reviews", JSON.stringify(all));
    setLocal(all);
    setPage(1);
    setTopic("All Reviews");
    setOpen(false);
  }

  return (
    <>
      <main>
        <section className="pt-10">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
            <p className="text-sm text-slate">
              <Link to="/">Home</Link> / Reviews
            </p>
            <p className="mt-5 inline-block rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold uppercase">
              • Patron Testimonials &amp; Ratings
            </p>
            <h1 className="mt-3 text-4xl font-bold">Client Reviews</h1>
            <p className="mt-2 max-w-2xl text-[15px] text-charcoal">
              Explore patron experiences with our vehicles, bookings and
              concierge service.
            </p>
            <ReviewSummary reviews={reviews} onWrite={write} />
            {open && signedIn && (
              <ReviewForm onSave={add} onCancel={() => setOpen(false)} />
            )}
            <nav className="mt-8 rounded border border-primary/10 bg-white p-4">
              <div aria-label="Review topics" className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    aria-pressed={topic === t}
                    className="rounded border px-3 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-white transition-colors duration-150 aria-[pressed=false]:hover:bg-white/80"
                    onClick={() => {
                      setTopic(t);
                      setPage(1);
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </nav>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.slice((page - 1) * 6, page * 6).map((r) => (
                <article
                  key={r.id}
                  className="rounded-lg border border-primary/10 bg-white p-5"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <h2 className="font-heading font-bold">{r.name}</h2>
                    <span
                      className="text-gold-ink"
                      aria-label={r.rating + " out of 5"}
                    >
                      {"★".repeat(r.rating)}
                    </span>
                  </div>
                  <small>{r.date}</small>
                  <p className="mt-3 text-xs font-semibold">{r.vehicle}</p>
                  <blockquote className="mt-3 text-sm leading-6">
                    “{r.quote}”
                  </blockquote>
                  <p className="mt-4 text-xs text-gold-ink">{r.category}</p>
                </article>
              ))}
            </div>
            <nav className="mt-8">
              {pages > 1 && (
                <nav
                  aria-label="Review pages"
                  className="my-4 flex justify-center gap-3"
                >
                  {Array.from({ length: pages }, (_, i) => (
                    <button
                      key={i}
                      className="rounded border px-3 py-1 aria-[current=page]:bg-gold"
                      aria-current={page === i + 1 ? "page" : undefined}
                      onClick={() => setPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                </nav>
              )}
            </nav>
            <section className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="overflow-hidden rounded-lg bg-white">
                <FleetPhoto
                  slug="porsche-911-gt3"
                  className="h-56 w-full object-cover"
                />
                <section className="bg-primary p-5 text-white">
                  <p className="text-xs font-semibold text-gold">
                    PRIVATE VILLA DELIVERY
                  </p>
                  <h2 className="mt-2 text-xl font-bold">
                    Discreet Architectural Integration
                  </h2>
                  <p className="mt-2 text-sm text-white/80">
                    White-glove arrival right to your private driveway.
                  </p>
                </section>
              </article>
              <article className="overflow-hidden rounded-lg bg-white">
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
            <section className="mt-8 flex flex-col gap-6 rounded-lg bg-gradient-to-r from-primary to-charcoal p-6 text-white lg:flex-row lg:items-center lg:justify-between m-2">
              <section>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Curated Grand Tours &amp; Exotics
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold">
                  Reserve Your Own Experience Today
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  Choose your rental dates and pickup location, or contact our
                  team for help planning your trip.
                </p>
              </section>
              <ul className="flex flex-wrap gap-3">
                <li>
                  <Link
                    className="inline-block rounded bg-gold px-5 py-3 text-primary font-semibold"
                    to="/cars"
                  >
                    Explore the Fleet →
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
    </>
  );
}
