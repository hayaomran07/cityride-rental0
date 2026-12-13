import { Link } from "react-router";
import FleetPhoto from "../components/FleetPhoto";
import { useState, useEffect, useRef } from "react";

export default function PopularQuestions() {
  const questions = useRef(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(0);
  const [hasResults, setHasResults] = useState(true);

  useEffect(function () {
    const sections = questions.current.children;
    const search = query.trim().toLowerCase();
    let total = 0;

    for (let i = 0; i < sections.length; i++) {
      const items = sections[i].querySelectorAll("details");
      let count = 0;

      for (let j = 0; j < items.length; j++) {
        const text = items[j].textContent.toLowerCase().replace(/\s+/g, " ");
        items[j].hidden = !text.includes(search);
        if (!items[j].hidden) count++;
      }

      sections[i].querySelector(".item-count").textContent = count + (count === 1 ? " ITEM" : " ITEMS");
      sections[i].hidden = count === 0 || (category !== 0 && category !== i + 1);
      if (!sections[i].hidden) total += count;
    }
    setHasResults(total > 0);
  }, [query, category]);

  return (
    <main>
      <section id="faq-hero" className="border-b border-charcoal bg-primary pt-8 pb-16 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-canvas/75">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <span>/</span>
            <span className="font-semibold text-white">Popular Questions</span>
          </nav>

          <div id="faq-intro" className="mx-auto mt-6 max-w-3xl text-center">
            <p className="inline-block rounded-full border border-gold/40 bg-charcoal px-3 py-1 text-xs font-bold text-gold">
              CONCIERGE KNOWLEDGE BASE
            </p>
            <h1 className="mt-4 font-heading text-3xl font-bold text-white lg:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-sm leading-6 text-canvas/75 lg:text-base">
              Everything you need to know about our luxury fleet,
              bookings, payments, and rental services.
            </p>
          </div>

          <div id="faq-statistics" className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-4 md:flex-row">
            <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
              <h2 className="font-heading text-xl font-bold text-gold">24 / 7</h2>
              <p className="mt-1 text-xs text-canvas/75">FBO &amp; Tarmac Concierge</p>
            </div>
            <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
              <h2 className="font-heading text-xl font-bold text-white">0 min</h2>
              <p className="mt-1 text-xs text-canvas/75">Queue Handover</p>
            </div>
            <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
              <h2 className="font-heading text-xl font-bold text-gold">100%</h2>
              <p className="mt-1 text-xs text-canvas/75">Chassis Guaranteed</p>
            </div>
            <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
              <h2 className="font-heading text-xl font-bold text-white">48 hrs</h2>
              <p className="mt-1 text-xs text-canvas/75">Complimentary Reschedule</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="relative z-10 -mt-8 rounded-xl border border-primary/10 bg-white p-4 shadow-sm">
          <input
            aria-label="Search questions"
            onChange={event => setQuery(event.target.value)}
            type="search"
            placeholder="Search for a question..."
            className="h-11 w-full rounded-lg border border-primary/10 bg-canvas px-4 text-sm text-primary focus:border-primary focus:outline-none"
          />

          <div id="faq-categories" className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={category === 0}
              onClick={() => setCategory(0)}
              className="rounded-lg border border-primary/10 bg-canvas px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              All Questions (12)
            </button>
            <button
              type="button"
              aria-pressed={category === 1}
              onClick={() => setCategory(1)}
              className="rounded-lg border border-primary/10 bg-canvas px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Driver Requirements
            </button>
            <button
              type="button"
              aria-pressed={category === 2}
              onClick={() => setCategory(2)}
              className="rounded-lg border border-primary/10 bg-canvas px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Payments &amp; Deposits
            </button>
            <button
              type="button"
              aria-pressed={category === 3}
              onClick={() => setCategory(3)}
              className="rounded-lg border border-primary/10 bg-canvas px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Pickup &amp; Return Logistics
            </button>
            <button
              type="button"
              aria-pressed={category === 4}
              onClick={() => setCategory(4)}
              className="rounded-lg border border-primary/10 bg-canvas px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              Insurance &amp; Protection
            </button>
          </div>
        </div>

        <div ref={questions} className="mt-10 space-y-10">
          <div>
            <div className="section-label flex items-center justify-between gap-2 text-xs font-bold text-slate">
              <div className="flex items-center gap-2">
                <span className="text-gold-ink">SECTION 01</span>
                <span>&bull;</span>
                <span className="item-count">3 ITEMS</span>
              </div>
              <span className="hidden text-xs font-normal text-slate sm:inline">Age, license &amp; documentation standards</span>
            </div>

            <h2 className="mt-1 font-heading text-xl font-bold text-primary">
              Driver Requirements &amp; Eligibility
            </h2>

            <div className="mt-4 space-y-3">
              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  01 What are the minimum age requirements to rent a vehicle?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Drivers must be at least 21 years old to rent a vehicle.
                  Some luxury and high-performance vehicles may require a higher minimum age.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  02 What documents do I need to provide when renting a car?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  You need a valid driving license, a government-issued ID or passport,
                  and a valid payment method.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  03 Can I rent a car with a newly issued driving license?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Drivers must have held a valid driving license for at least one year
                  before renting a vehicle.
                </p>
              </details>
            </div>
          </div>

          <div>
            <div className="section-label flex items-center justify-between gap-2 text-xs font-bold text-slate">
              <div className="flex items-center gap-2">
                <span className="text-gold-ink">SECTION 02</span>
                <span>&bull;</span>
                <span className="item-count">3 ITEMS</span>
              </div>
              <span className="hidden text-xs font-normal text-slate sm:inline">Card holds, transparent rates &amp; billing</span>
            </div>

            <h2 className="mt-1 font-heading text-xl font-bold text-primary">
              Payment, Holds and Pricing
            </h2>

            <div className="mt-4 space-y-3">
              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  01 What payment methods do you accept?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  We accept major credit and debit cards.
                  All payments must be completed using a valid payment method.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  02 Is a security deposit required?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Yes, a refundable security deposit may be required
                  before the vehicle is handed over.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  03 Are there any additional charges?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Additional charges may apply depending on the rental period,
                  selected vehicle, and any extra services requested.
                </p>
              </details>
            </div>
          </div>

          <div>
            <div className="section-label flex items-center justify-between gap-2 text-xs font-bold text-slate">
              <div className="flex items-center gap-2">
                <span className="text-gold-ink">SECTION 03</span>
                <span>&bull;</span>
                <span className="item-count">3 ITEMS</span>
              </div>
              <span className="hidden text-xs font-normal text-slate sm:inline">Tarmac handover, delivery &amp; return rules</span>
            </div>

            <h2 className="mt-1 font-heading text-xl font-bold text-primary">
              Logistics, Delivery and Return
            </h2>

            <div className="mt-4 space-y-3">
              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  01 Can I have the vehicle delivered to my location?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Yes, we offer vehicle delivery to selected locations.
                  Delivery availability may depend on your area.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  02 Can I return the vehicle to a different location?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Yes, different return locations may be available upon request.
                  Additional fees may apply.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  03 What should I do when returning the vehicle?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Please return the vehicle at the agreed time and location
                  with all keys and provided accessories.
                </p>
              </details>
            </div>
          </div>

          <div>
            <div className="section-label flex items-center justify-between gap-2 text-xs font-bold text-slate">
              <div className="flex items-center gap-2">
                <span className="text-gold-ink">SECTION 04</span>
                <span>&bull;</span>
                <span className="item-count">3 ITEMS</span>
              </div>
              <span className="hidden text-xs font-normal text-slate sm:inline">Liability coverage, waivers &amp; schedule changes</span>
            </div>

            <h2 className="mt-1 font-heading text-xl font-bold text-primary">
              Protection, Damage &amp; Cancellations
            </h2>

            <div className="mt-4 space-y-3">
              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  01 Is insurance included in the rental price?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Basic protection may be included depending on the selected vehicle
                  and rental package. Additional coverage options may also be available.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  02 What should I do if the vehicle gets damaged?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  You should contact our customer support team immediately
                  and report any damage or accident involving the vehicle.
                </p>
              </details>

              <details className="rounded-xl border border-primary/10 bg-white p-4">
                <summary className="cursor-pointer text-sm font-semibold text-primary">
                  03 What is your cancellation policy?
                </summary>
                <p className="mt-3 border-t border-primary/5 pt-3 text-xs leading-6 text-slate">
                  Cancellation conditions depend on the booking details
                  and the time of cancellation. Please contact our support team
                  for assistance.
                </p>
              </details>
            </div>
          </div>
        </div>

        {!hasResults && <p role="status">No matching questions.</p>}

        <section id="vip-concierge" className="mt-12 flex flex-col overflow-hidden rounded-xl border border-primary/10 bg-white md:flex-row">
          <div className="md:w-2/5">
            <FleetPhoto slug="mercedes-benz-gle" className="h-60 w-full object-cover md:h-full" />
          </div>

          <div className="flex flex-1 flex-col justify-center p-6 lg:p-8">
            <p className="text-xs font-bold text-gold-ink">VIP CONCIERGE ESCORT</p>

            <h2 className="mt-1 font-heading text-2xl font-bold text-primary">
              Custom Corporate &amp; Production Charters
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate">
              Organizing film shoots, private security escorts, or diplomatic
              summits requiring multi-vehicle or exotic convoys?
              Our Senior Logistics Director oversees complex fleet operations worldwide.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-charcoal"
              >
                Request Fleet Dossier &nearr;
              </Link>

              <span className="text-xs text-slate">Response time: under 15 minutes</span>
            </div>
          </div>
        </section>

        <section id="still-need-help" className="mt-8 mb-14 flex flex-col justify-between gap-6 rounded-xl border border-charcoal bg-primary p-6 text-white lg:flex-row lg:items-center lg:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-gold">READY TO ASSIST</p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-white">
              Still Need Help?
            </h2>

            <p className="mt-2 text-sm leading-6 text-canvas/75">
              Our reservation dispatch officers are stationed across North American
              &amp; European time zones to orchestrate customized itinerary delivery
              and technical specifications.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:w-80">
            <div className="flex items-center justify-between rounded-lg border border-charcoal bg-charcoal/80 px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-canvas/75">CALL CONCIERGE 24/7</p>
                <a href="tel:+970599564" className="text-sm font-bold text-white transition-colors hover:text-gold">
                  +970 599 564
                </a>
              </div>
              <span className="text-gold">&rarr;</span>
            </div>

            <div>
              <Link
                to="/contact"
                className="block w-full rounded-lg bg-gold px-4 py-3 text-center text-xs font-bold text-primary transition-colors hover:bg-gold-hover"
              >
                Send Dispatch Inquiry &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
