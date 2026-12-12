import FleetPhoto from "../components/FleetPhoto";
import { useState } from "react";
import { Link } from "react-router";
const groups = [
  {
    title: "Driver Requirements & Eligibility",
    items: [
      {
        q: "01 What are the minimum age requirements to rent a vehicle?",
        a: "The standard minimum age is 25 at pickup. Select hypercars require drivers to be at least 28. See Driver Eligibility in the rental terms.",
      },
      {
        q: "02 What documents do I need to provide when renting a car?",
        a: "You need a valid driving license, a government-issued ID or passport,\n                  and a valid payment method.",
      },
      {
        q: "03 Can I rent a car with a newly issued driving license?",
        a: "CityRide requires at least 36 consecutive months of clean driving history. See the driver eligibility clause for details.",
      },
    ],
  },
  {
    title: "Payment, Holds and Pricing",
    items: [
      {
        q: "01 What payment methods do you accept?",
        a: "A credit card is required for the security hold. Debit and prepaid cards cannot be used for that hold.",
      },
      {
        q: "02 Is a security deposit required?",
        a: "Yes, a refundable security deposit may be required\n                  before the vehicle is handed over.",
      },
      {
        q: "03 Are there any additional charges?",
        a: "Additional charges may apply depending on the rental period,\n                  selected vehicle, and any extra services requested.",
      },
    ],
  },
  {
    title: "Logistics, Delivery and Return",
    items: [
      {
        q: "01 Can I have the vehicle delivered to my location?",
        a: "Yes, we offer vehicle delivery to selected locations.\n                  Delivery availability may depend on your area.",
      },
      {
        q: "02 Can I return the vehicle to a different location?",
        a: "Yes, different return locations may be available upon request.\n                  Additional fees may apply.",
      },
      {
        q: "03 What should I do when returning the vehicle?",
        a: "Please return the vehicle at the agreed time and location\n                  with all keys and provided accessories.",
      },
    ],
  },
  {
    title: "Protection, Damage & Cancellations",
    items: [
      {
        q: "01 Is insurance included in the rental price?",
        a: "Basic protection may be included depending on the selected vehicle\n                  and rental package. Additional coverage options may also be available.",
      },
      {
        q: "02 What should I do if the vehicle gets damaged?",
        a: "You should contact our customer support team immediately\n                  and report any damage or accident involving the vehicle.",
      },
      {
        q: "03 What is your cancellation policy?",
        a: "Cancellation conditions depend on the booking details\n                  and the time of cancellation. Please contact our support team\n                  for assistance.",
      },
    ],
  },
];
export default function PopularQuestions() {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("All questions");
  const visible = groups
    .filter((g) => category === "All questions" || category === g.title)
    .map((g) => ({
      ...g,
      items: g.items.filter((x) =>
        (x.q + " " + x.a).toLowerCase().includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((g) => g.items.length);
  return (
    <>
      <main>
        <section
          id="faq-hero"
          className="border-b border-charcoal bg-primary px-6 pt-8 pb-16 text-white lg:px-12"
        >
          <div className="mx-auto max-w-[1440px]">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-slate"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-white">
                Popular Questions
              </span>
            </nav>
            <div id="faq-intro" className="mx-auto mt-6 max-w-3xl text-center">
              <p className="inline-block rounded-full border border-gold/40 bg-charcoal px-3 py-1 text-xs font-bold text-gold">
                CONCIERGE KNOWLEDGE BASE
              </p>
              <h1 className="mt-4 font-heading text-3xl font-bold text-white lg:text-5xl">
                Frequently Asked Questions
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate lg:text-base">
                Everything you need to know about our luxury fleet, bookings,
                payments, and rental services.
              </p>
            </div>
            <div
              id="faq-statistics"
              className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-4 md:flex-row"
            >
              <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
                <h2 className="font-heading text-xl font-bold text-gold">
                  24 / 7
                </h2>
                <p className="mt-1 text-xs text-slate">
                  FBO &amp; Tarmac Concierge
                </p>
              </div>
              <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
                <h2 className="font-heading text-xl font-bold text-white">
                  12
                </h2>
                <p className="mt-1 text-xs text-slate">Questions answered</p>
              </div>
              <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
                <h2 className="font-heading text-xl font-bold text-gold">
                  100%
                </h2>
                <p className="mt-1 text-xs text-slate">Chassis Guaranteed</p>
              </div>
              <div className="flex-1 rounded-xl border border-charcoal bg-charcoal/70 p-4 text-center">
                <h2 className="font-heading text-xl font-bold text-white">
                  48 hrs
                </h2>
                <p className="mt-1 text-xs text-slate">
                  Complimentary Reschedule
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="relative z-10 -mt-8 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <input
              type="search"
              placeholder="Search for a question..."
              className="h-11 w-full rounded-lg border border-gray-200 bg-canvas px-4 text-sm text-primary focus:border-primary focus:outline-none"
              aria-label="Search questions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div
              id="faq-categories"
              className="mt-3 flex flex-wrap items-center gap-2"
            >
              {["All questions", ...groups.map((g) => g.title)].map((label) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={category === label}
                  onClick={() => setCategory(label)}
                  className="rounded-lg border px-3 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-white transition-colors duration-150 aria-[pressed=false]:hover:bg-white/80"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {visible.map((group) => (
            <section key={group.title} className="mt-8">
              <h2 className="font-heading text-xl font-bold">{group.title}</h2>
              <div className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <details
                    key={item.q}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <summary className="cursor-pointer font-semibold">
                      {item.q}
                    </summary>
                    <p className="mt-2 text-sm leading-6">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          {!visible.length && <p role="status">No matching questions.</p>}
          <section
            id="vip-concierge"
            className="mt-12 flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white md:flex-row"
          >
            <div className="md:w-2/5">
              <FleetPhoto
                slug="mercedes-benz-gle"
                className="h-60 w-full object-cover md:h-full"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 lg:p-8">
              <p className="text-xs font-bold text-gold">
                VIP CONCIERGE ESCORT
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-primary">
                Custom Corporate &amp; Production Charters
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate">
                Organizing film shoots, private security escorts, or diplomatic
                summits requiring multi-vehicle or exotic convoys? Our Senior
                Logistics Director oversees complex fleet operations worldwide.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-charcoal"
                >
                  Request Fleet Dossier ↗
                </Link>
                <span className="text-xs text-slate">
                  Response time: under 15 minutes
                </span>
              </div>
            </div>
          </section>
          <section
            id="still-need-help"
            className="mt-8 mb-14 flex flex-col justify-between gap-6 rounded-xl border border-charcoal bg-primary p-6 text-white lg:flex-row lg:items-center lg:p-8"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-gold">READY TO ASSIST</p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-white">
                Still Need Help?
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate">
                Our reservation dispatch officers are stationed across North
                American &amp; European time zones to orchestrate customized
                itinerary delivery and technical specifications.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:w-80">
              <div className="flex items-center justify-between rounded-lg border border-charcoal bg-charcoal/80 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-slate">
                    EMAIL CONCIERGE
                  </p>
                  <a
                    href="mailto:info@cityride.com"
                    className="text-sm font-bold text-white transition-colors hover:text-gold"
                  >
                    info@cityride.com
                  </a>
                </div>
                <span className="text-gold">→</span>
              </div>
              <div>
                <Link
                  to="/contact"
                  className="block w-full rounded-lg bg-gold px-4 py-3 text-center text-xs font-bold text-primary transition-colors hover:bg-[#C7A260]"
                >
                  Send Dispatch Inquiry →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
