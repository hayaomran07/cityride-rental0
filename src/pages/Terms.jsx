import {
  House,
  RotateCwClock,
  BookOpenText,
  CircleHelp,
  Headset,
  Mail,
  ShieldCheck,
  Gavel,
  CalendarDays,
  IdCard,
  ClipboardCheck,
  Fingerprint,
  CircleCheck,
  Camera,
  QrCode,
  History,
  Shield,
  BadgeCheck,
  Ban,
  CigaretteOff,
  PawPrint,
  Lock,
  Phone,
  SquareLetterQ,
} from "lucide-react";
import { Link } from "react-router";
import ClauseCard from "../components/ClauseCard";
import useActiveClause from "../hooks/useActiveClause";
function Terms() {
  const activeId = useActiveClause();
  return (
    <main>
      <section
        data-terms-hero
        aria-labelledby="hero-title"
        className="pt-8 sm:pt-10 pb-4"
      >
        <div className="mx-auto max-w-[1440px] mb-8 px-4 sm:px-6 lg:px-12 text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1">
            <Link
              to="/"
              className="flex items-center gap-1 transition-colors duration-300 hover:text-slate"
            >
              <House className="w-3 h-3 shrink-0 text-slate" />
              Home
            </Link>
            <span aria-hidden="true" className="text-slate">
              &gt;
            </span>
            <b className="text-gold-ink" aria-current="page">
              {" "}
              Terms &amp; Conditions
            </b>
          </nav>
        </div>
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between">
            <p className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-2 py-1 text-[11px] font-bold uppercase tracking-wider">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gold-ink"
              ></span>
              Legal Repository // Protocol 2026
            </p>
            <p className="flex items-center gap-1 text-sm">
              <RotateCwClock className="w-4 h-4 shrink-0 text-gold-ink" />
              LAST UPDATED: NOVEMBER 26, 2026
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-2">
              <h1
                id="hero-title"
                className="max-w-[680px] font-heading text-[32px] font-bold leading-[40px] tracking-tight lg:text-[48px] lg:leading-[56px]"
              >
                Terms &amp; Conditions
              </h1>
              <p className="text-charcoal/80 text-xl leading-7">
                Please review our luxury vehicle rental agreement, driver
                eligibility standards, and client responsibilities. These
                statutory policies preserve mechanical integrity, client
                confidentiality, and unconditional road superiority.
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <ol
            role="list"
            className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <li className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className="mt-3 font-heading font-bold text-sm text-gold-ink">
                Chassis Match Guarantee
              </p>
              <h3 className="mt-auto text-2xl text-primary">100% Exact VIN</h3>
              <p className="mt-2 text-sm text-slate">
                No surrogate substitutions
              </p>
            </li>
            <li className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className="mt-3 font-heading font-bold text-sm text-gold-ink">
                Cancellation Window
              </p>
              <h3 className="mt-auto text-2xl text-primary">48 Hours</h3>
              <p className="mt-2 text-sm text-slate">
                Full zero-penalty refund
              </p>
            </li>
            <li className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className="mt-3 font-heading font-bold text-sm text-gold-ink">
                Daily Allowance
              </p>
              <h3 className="mt-auto text-2xl text-primary">200–250 Mi</h3>
              <p className="mt-2 text-sm text-slate">
                Complimentary tier range
              </p>
            </li>
            <li className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className="mt-3 font-heading font-bold text-sm text-gold-ink">
                Pre-Auth Security
              </p>
              <h3 className="mt-auto text-2xl text-primary">$2.5k – $3.5k</h3>
              <p className="mt-2 text-sm text-slate">Auto-released 48-72h</p>
            </li>
          </ol>
        </div>
      </section>
      <section aria-labelledby="policy-title" className="pt-8 sm:pt-10 pb-4">
        <div className="mx-auto max-w-[1440px] grid gap-6 px-4 pb-12 sm:px-6 lg:grid-cols-12 lg:px-12">
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <nav
              aria-labelledby="policy-title"
              className="rounded-lg border border-primary/10 bg-white p-5"
            >
              <h2
                id="policy-title"
                className="flex items-center gap-2 font-heading font-bold"
              >
                <BookOpenText
                  className="h-4 w-4 shrink-0 text-gold-ink"
                  aria-hidden="true"
                />
                Document Directory
              </h2>

              <ol className="mt-4 space-y-2">
                <li>
                  <a
                    href="#acceptance-of-terms"
                    aria-current={
                      activeId === "acceptance-of-terms"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">01.</span>
                    Acceptance of Terms
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Driver-Eligibility-&-Verification"
                    aria-current={
                      activeId === "Driver-Eligibility-&-Verification"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">02.</span>
                    Driver Eligibility &amp; Verification
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href="#Reservations-&-Confirmation"
                    aria-current={
                      activeId === "Reservations-&-Confirmation"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">03. </span> Reservations
                    &amp; Confirmation
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Rental-Fees-&-Payment-Protocols"
                    aria-current={
                      activeId === "Rental-Fees-&-Payment-Protocols"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">04. </span> Rental Fees
                    &amp; Payment Protocols
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Security-Deposit-&-Authorizations"
                    aria-current={
                      activeId === "Security-Deposit-&-Authorizations"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">05. </span> Security
                    Deposit &amp; Authorizations
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Cancellations-&-Itinerary-Changes"
                    aria-current={
                      activeId === "Cancellations-&-Itinerary-Changes"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">06. </span> Cancellations
                    &amp; Itinerary Changes
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Handover-&-Return-Protocol"
                    aria-current={
                      activeId === "Handover-&-Return-Protocol"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">07. </span> Handover &amp;
                    Return Protocol
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Insurance-&-Liability-Architecture"
                    aria-current={
                      activeId === "Insurance-&-Liability-Architecture"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">08. </span> Insurance &amp;
                    Liability Architecture
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Vehicle-Operation-Restrictions"
                    aria-current={
                      activeId === "Vehicle-Operation-Restrictions"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">09. </span> Vehicle
                    Operation Restrictions
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Data-Protection-&-Privacy"
                    aria-current={
                      activeId === "Data-Protection-&-Privacy"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">10. </span> Data Protection
                    &amp; Privacy
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#Concierge-&-Legal-Contact"
                    aria-current={
                      activeId === "Concierge-&-Legal-Contact"
                        ? "location"
                        : undefined
                    }
                    className="group flex rounded px-3 py-2 text-sm transition-colors duration-150 hover:bg-surface-strong aria-[current=location]:bg-surface-strong gap-2"
                  >
                    <span className="text-gold-ink">11. </span> Concierge &amp;
                    Legal Contact
                    <span className="ml-auto text-canvas transition-colors duration-150 group-hover:text-slate group-aria-[current=location]:text-gold-ink">
                      &gt;
                    </span>
                  </a>
                </li>
              </ol>
            </nav>

            <div className="rounded-lg bg-gradient-to-br from-primary via-primary to-charcoal p-6 text-white shadow-md">
              <p className="flex gap-1 text-gold">
                <CircleHelp className="w-6 h-6 shrink-0 text-gold" />
                Client Concierge
              </p>
              <h3 className="text-2xl">Questions on Terms?</h3>
              <p className="text-canvas/75 text-sm">
                Our private client desk is available 24/7 to clarify bespoke
                rental riders, corporate leasing, or cross-border protocols.
              </p>
              <div className="mt-4 grid gap-2">
                <Link
                  to="/popular-questions"
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-gold text-primary hover:bg-gold-hover"
                >
                  <Headset className="w-6 h-6 shrink-0 text-primary" />
                  Browse Popular Questions
                </Link>
                <a
                  href="#Concierge-&-Legal-Contact"
                  className="mt-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white hover:bg-white/20"
                >
                  <Mail className="w-6 h-6 shrink-0 text-gold" />
                  Direct Legal Desk
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-surface-strong/60 p-4">
              <ShieldCheck className="w-6 h-6 shrink-0 text-gold-ink" />
              <div>
                <p className="font-bold text-primary">Enforceable Protocol</p>
                <p className="text-sm text-slate">
                  Governed by Nablus's Civil Code
                </p>
              </div>
            </div>
          </aside>

          <ul className="min-w-0 space-y-6 lg:col-span-9">
            <ClauseCard
              id="acceptance-of-terms"
              number="01"
              title="Acceptance of Terms"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm font-bold uppercase text-gold-ink">
                  Binding Covenant
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                By accessing, browsing, submitting reservation requisitions, or
                accepting physical possession of any vehicle within the CityRide
                fleet portfolio, you (“The Renter” or “Authorized Principal”)
                agree unconditionally to be bound by this Master Vehicle Lease
                Agreement and all associated annexes.
              </p>
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                These Terms constitute a legally enforceable commercial contract
                between you and CityRide Bespoke Automotives LLC. If you do not
                consent to every covenant contained herein, you must immediately
                abort vehicle booking requests and forfeit physical delivery
                allocations. Digital confirmation, biometric e-signatures, or
                signature endorsement upon physical handover tablets shall
                constitute formal ratification.
              </p>

              <p className="mt-2 mx-4 flex gap-2">
                <Gavel className="w-6 h-6 shrink-0 text-gold-ink"></Gavel>
                CityRide reserves the right to modify operating protocols at its
                sole discretion. Revisions become effective instantaneously upon
                publication to the CityRide legal repository with verified
                timestamp logs.
              </p>
            </ClauseCard>
            <ClauseCard
              id="Driver-Eligibility-&-Verification"
              number="02"
              title="Driver Eligibility & Verification"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  CREDENTIAL CRITERIA
                </span>
              }
            >
              <p className="mt-2 mx-4 text-xl leading-6 text-charcoal">
                Owing to the extreme performance envelopes and mechanical
                exclusivity of CityRide vehicles, all primary drivers and
                secondary designated drivers must fulfill stringent verification
                protocols prior to ignition clearance:
              </p>
              <div className="mt-6 grid gap-12 md:grid-cols-2">
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold text-2xl">
                    <CalendarDays className="w-6 h-6 mt-1 shrink-0 text-gold-ink" />
                    Minimum Age Threshold
                  </h4>
                  <p>
                    Primary and permitted operators must be at least twenty-five
                    (25) years of age on or before the rental commencement
                    timestamp. Select Hypercar category vehicles mandate a
                    minimum operator age of 28 years.
                  </p>
                </div>
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold text-2xl">
                    <IdCard className="w-6 h-6 mt-1 shrink-0 text-gold-ink" />
                    License Validation
                  </h4>
                  <p>
                    Possession of an unexpired, original state driver's license
                    or valid International Driving Permit (IDP) accompanied by
                    an original national passport. Temporary paper permits or
                    photocopies are rigorously declined.
                  </p>
                </div>
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold text-2xl">
                    <ClipboardCheck className="w-6 h-6 mt-1 shrink-0 text-gold-ink" />
                    Three-Year Clean History
                  </h4>
                  <p>
                    Minimum of thirty-six (36) consecutive months of clean
                    driving record. Motor Vehicle Record (MVR) screening must
                    reveal zero major infractions, zero DUIs, and no reckless
                    driving convictions within the trailing 5-year bracket.
                  </p>
                </div>
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold text-2xl">
                    <Fingerprint className="w-6 h-6 mt-1 shrink-0 text-gold-ink" />
                    Real-time Biometric KYC
                  </h4>
                  <p>
                    Completion of automated digital identity verification
                    including live facial liveness analysis matching
                    government-issued identification before physical vehicle
                    transfer.
                  </p>
                </div>
              </div>
              <p className="mx-6 mt-4">
                <span className="font-bold text-charcoal">
                  Sole Driver Principle:
                </span>{" "}
                No unauthorized individual may operate the vehicle under any
                circumstances. Allowing an unauthorized person behind the
                steering wheel constitutes an immediate breach, instantly
                revoking all insurance indemnification and triggering a $5,000
                liquidated damages assessment.
              </p>
            </ClauseCard>
            <ClauseCard
              id="Reservations-&-Confirmation"
              number="03"
              title="Reservations & Confirmation"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  VIN ALLOCATION
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                Unlike conventional mass-market rental providers, CityRide
                operates on an{" "}
                <span className="font-bold">
                  Exact Chassis &amp; VIN Guarantee
                </span>{" "}
                model. When your booking receives formal confirmation, the exact
                chassis number, exterior coachwork finish, and bespoke interior
                specification shown during checkout are locked specifically to
                your itinerary.
              </p>
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                A reservation request is deemed legally confirmed only after:
              </p>
              <ul className="mt-3 space-y-2 pl-2">
                <li className="flex items-start gap-2 text-sm">
                  <CircleCheck className="h-4 w-4 shrink-0 text-gold-ink" />
                  Full settlement of the upfront rental tariff or specified
                  deposit via an approved primary payment method.
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CircleCheck className="h-4 w-4 shrink-0 text-gold-ink" />
                  Satisfactory underwriting clearance of the driver's MVR and
                  identity verification dossiers.
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CircleCheck className="h-4 w-4 shrink-0 text-gold-ink" />
                  Receipt of confirmed dispatch instructions including verified
                  FBO hangar, heliport, or luxury residence drop-off
                  coordinates.
                </li>
              </ul>
            </ClauseCard>
            <ClauseCard
              id="Rental-Fees-&-Payment-Protocols"
              number="04"
              title="Rental Fees & Payment Protocols"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  FISCAL ARCHITECTURE
                </span>
              }
            >
              <p className="mt-2 mx-4 text-base leading-7 text-charcoal">
                All published rates reflect 24-hour cycle tranches. Quotations
                are structured with absolute transparency and encompass
                statutory municipal rental surcharges and standard fleet
                preparation.
              </p>
              <div className="mx-4 mt-4 divide-y divide-primary/10 rounded-lg bg-surface p-4">
                <p className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="rounded px-2 py-1 text-sm text-charcoal font-bold">
                    Daily Mileage Inclusion
                  </span>
                  <span className="rounded px-2 py-1 text-sm text-gold-ink font-bold">
                    200 Miles (Exotic) / 250 Miles (Grand Tourer)
                  </span>
                </p>
                <p className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="rounded px-2 py-1 text-sm text-charcoal font-bold">
                    Excess Mileage Tariff
                  </span>
                  <span className="rounded px-2 py-1 text-sm">
                    $3.50 – $5.75 / Additional Mile (Vehicle Specific)
                  </span>
                </p>
                <p className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="rounded px-2 py-1 text-sm text-charcoal font-bold">
                    Fuel Standard
                  </span>
                  <span className="rounded px-2 py-1 text-sm">
                    Delivered Full (91–93 Octane Premium Required / Receipts
                    Retained)
                  </span>
                </p>
                <p className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="rounded px-2 py-1 text-sm text-charcoal font-bold">
                    Payment Methods Accepted
                  </span>
                  <span className="rounded px-2 py-1 text-sm">
                    Visa Infinite, Mastercard World Elite, Amex Centurion/Plat,
                    Wire
                  </span>
                </p>
              </div>
              <small className="block mx-4 mt-4 text-sm leading-6">
                Debit cards and prepaid monetary cards are not permitted for
                security pre-authorizations under any circumstance. Currency
                conversions are conducted via prevailing real-time interbank
                foreign exchange rates on the date of transaction settlement.
              </small>
            </ClauseCard>
            <ClauseCard
              id="Security-Deposit-&-Authorizations"
              number="05"
              title="Security Deposit & Authorizations"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  ESCROW HOLD
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                A mandatory incidental pre-authorization hold is placed on the
                Renter’s verified credit instrument twenty-four (24) hours
                preceding physical ignition release:
              </p>
              <div className="my-2 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-surface-strong p-4">
                  <p className="text-xs font-bold uppercase text-gold-ink">
                    TIER I / EXECUTIVE & GT
                  </p>
                  <p className="mt-1 text-xl font-bold">$2,500 Hold</p>
                  <p className="mt-1 text-sm">
                    Covers incidental tolls, minor re-fueling discrepancies, and
                    basic detailing needs.
                  </p>
                </div>
                <div className="rounded-lg bg-surface-strong p-4">
                  <p className="text-xs font-bold uppercase text-gold-ink">
                    TIER II / SUPERCAR & BESPOKE
                  </p>
                  <p className="mt-1 text-xl font-bold">$3,500 – $5,000 Hold</p>
                  <p className="mt-1 text-sm">
                    Dedicated pre-auth for mid-engine exotics and limited
                    chassis series allocations.
                  </p>
                </div>
              </div>
              <p className="mx-4 mt-2">
                <span className="font-bold text-charcoal">
                  Release Architecture:{" "}
                </span>
                Upon vehicle redelivery and satisfactory execution of our
                80-point digital telemetry and cosmetic check, CityRide
                immediately transmits a full authorization release notification
                to the acquiring bank within
                <span className="font-bold text-charcoal">
                  48 to 72 hours.{" "}
                </span>
                Dependent on your issuing institution’s internal clearing
                procedures, funds typically reflect in your ledger within 3 to 5
                business days.
              </p>
            </ClauseCard>
            <ClauseCard
              id="Cancellations-&-Itinerary-Changes"
              number="06"
              title="Cancellations & Itinerary Changes"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  FLEXIBILITY TIMELINE
                </span>
              }
            >
              <ol className="mt-4 mx-6 space-y-6 border-l-2 border-primary/10 pl-5">
                <li className="relative">
                  <span className="absolute -left-[26px] top-3 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-gold-ink ring-4 ring-white" />
                  <h4 className="leading-6 font-heading font-bold">
                    &gt; More than 48 hours before delivery
                  </h4>
                  <p className="mt-1 text-[13px] leading-5 tracking-[0.01em] text-charcoal">
                    Full 100% refund returned to the original card, or 110%
                    allocation as lifetime CityRide Fleet Credits without
                    blackout dates.
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[26px] top-3 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-white" />
                  <h4 className="leading-6 font-heading font-bold">
                    24 to 48 Hours Prior to Delivery
                  </h4>
                  <p className="mt-1 text-[13px] leading-5 tracking-[0.01em] text-charcoal">
                    50% rental fare reimbursement or one-time complimentary
                    calendar rescheduling within 90 days.
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[26px] top-3 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#BA1A1A] ring-4 ring-white" />
                  <h4 className="leading-6 font-heading font-bold">
                    &lt; 24 Hours or Delivery No-Show
                  </h4>
                  <p className="mt-1 text-[13px] leading-5 tracking-[0.01em] text-charcoal">
                    Full 24-hour daily rate retained to indemnify vehicle
                    holding costs and private staging logistics. Security
                    deposit holds are voided immediately.
                  </p>
                </li>
              </ol>
            </ClauseCard>
            <ClauseCard
              id="Handover-&-Return-Protocol"
              number="07"
              title="Handover & Return Protocol"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  80-POINT PROTOCOL
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                CityRide executes an industry-benchmark white-glove delivery
                procedure. Whether requested at an executive airport FBO,
                private yacht slip, or residential estate, each handover follows
                a structured ritual:
              </p>
              <div className="my-4 grid gap-2 md:grid-cols-3">
                <div className="rounded-lg bg-surface-strong p-4 text-center">
                  <Camera className="mx-auto mb-1 h-6 w-6 text-gold-ink" />
                  <h4 className="font-heading font-bold">360° LiDAR Scan</h4>
                  <p className="mt-1 text-[16px] leading-5 text-slate">
                    Sub-millimeter baseline cosmetic mapping of wheels, carbon
                    lips, and panels.
                  </p>
                </div>
                <div className="rounded-lg bg-surface-strong p-4 text-center">
                  <QrCode className="mx-auto mb-1 h-6 w-6 text-gold-ink" />
                  <h4 className="font-heading font-bold">
                    Cockpit Orientation
                  </h4>
                  <p className="mt-1 text-[16px] leading-5 text-slate">
                    15-minute comprehensive walk-through of drive modes, launch
                    sequences, and telemetry.
                  </p>
                </div>
                <div className="rounded-lg bg-surface-strong p-4 text-center">
                  <History className="mx-auto mb-1 h-6 w-6 text-gold-ink" />
                  <h4 className="font-heading font-bold">
                    Grace Return Period
                  </h4>
                  <p className="mt-1 text-[16px] leading-5 text-slate">
                    Strict 30-minute grace window before standard half-day
                    overstay billing activates.
                  </p>
                </div>
              </div>
              <p className="mt-2 mx-4 text-sm leading-6 text-charcoal">
                Vehicles must be returned in an equivalent state of cleanliness.
                Hazardous interior debris, stains on fine hides/alcantara, or
                excessive grime incur an executive detailing surcharge ranging
                from $350 to $750.
              </p>
            </ClauseCard>
            <ClauseCard
              id="Insurance-&-Liability-Architecture"
              number="08"
              title="Insurance & Liability Architecture"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  RISK MITIGATION
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                Operating an ultra-performance vehicle requires clear liability
                allocation. Clients may choose between verifiable personal
                transferable full-coverage insurance or the integrated CityRide
                Shield protocol:
              </p>
              <div className="my-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-lg bg-surface p-5">
                  <h4 className="flex flex-wrap items-center gap-24 font-bold font-heading">
                    Client Personal Carrier
                    <span className="rounded bg-surface-strong px-2 py-0.5 text-[14px] font-heading">
                      Option A
                    </span>
                  </h4>
                  <p className="mt-2 text-[15px] leading-5 text-charcoal">
                    Comprehensive and collision limits must equal or exceed
                    $250,000 to cover replacement value of exotic assets.
                    Written declaration page must be verified prior to booking.
                  </p>
                  <p className="mt-3 flex items-center text-sm font-heading">
                    <Shield className="mx-2 h-6 w-6 text-gold-ink" />
                    Primary carrier responds first
                  </p>
                </div>
                <div className="rounded-lg bg-surface-strong shadow-sm p-5">
                  <h4 className="flex flex-wrap items-center gap-24 font-heading font-bold">
                    CityRide Shield Concierge
                    <span className="rounded bg-gold text-primary px-2 py-0.5 text-[14px] font-heading">
                      Recommended
                    </span>
                  </h4>
                  <p className="mt-2 text-[13px] leading-5 text-charcoal">
                    Zero-deductible comprehensive damage waiver covering
                    accidental panel damage, rim curb rashes, and windshield
                    stress cracks when driving within lawful parameters.
                  </p>
                  <p className="mt-3 flex items-center text-sm font-heading">
                    <BadgeCheck className="mx-2 h-6 w-6 text-gold-ink" />
                    Zero deductible on covered damages
                  </p>
                </div>
              </div>
              <p className="mx-4 mt-2">
                <span className="font-bold text-charcoal">
                  Gross Negligence Exclusion:
                </span>{" "}
                Neither insurance policy covers mechanical damage resulting from
                reckless operation, redline over-revving, driving through
                standing floodwaters, or operating while under intoxication or
                chemical impairment.
              </p>
            </ClauseCard>
            <ClauseCard
              id="Vehicle-Operation-Restrictions"
              number="09"
              title="Vehicle Operation Restrictions"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-[#BA1A1A] font-bold uppercase">
                  STRICT PROHIBITIONS
                </span>
              }
            >
              <p className="mt-2 mx-4 text-base leading-6 text-charcoal">
                To safeguard vehicle mechanical integrity and community safety,
                the following operational environments and actions are{" "}
                <span className="font-bold text-charcoal">
                  expressly prohibited
                </span>:
              </p>
              <div className="mt-6 sm:mx-4 grid grid-cols-1 gap-2 md:grid-cols-2">
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold font-heading">
                    <Ban className="w-6 h-6 mt-1 shrink-0 text-[#BA1A1A]" />
                    Racetrack &amp; Autocross
                  </h4>
                  <p className="mt-2 sm:mx-8">
                    Closed-course driving, drag racing, time attacks, or dyno
                    pulls unless part of an officially sanctioned CityRide Track
                    Event.
                  </p>
                </div>
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold font-heading">
                    <Ban className="w-6 h-6 mt-1 shrink-0 text-[#BA1A1A]" />
                    Drifting &amp; Burnouts
                  </h4>
                  <p className="mt-2 sm:mx-8">
                    Tire shredding, deliberate donut maneuvers, or intentional
                    traction defeat causing anomalous tire tread degradation.
                  </p>
                </div>
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold font-heading">
                    <CigaretteOff className="w-6 h-6 mt-1 shrink-0 text-[#BA1A1A]" />
                    Smoking &amp; Vaping
                  </h4>
                  <p className="mt-2 sm:mx-8">
                    Zero tolerance smoking, combustion products, or vaping
                    within vehicle cabins. Automatic $1,000 thermal ionization
                    sanitization fee.
                  </p>
                </div>
                <div className="rounded-lg bg-surface p-4">
                  <h4 className="flex items-center gap-2 font-bold font-heading">
                    <PawPrint className="w-6 h-6 mt-1 shrink-0 text-[#BA1A1A]" />
                    Pets &amp; Animals
                  </h4>
                  <p className="mt-2 sm:mx-8">
                    Non-crated animals or domestic pets in vehicles equipped
                    with semi-aniline leather or delicate suede surfaces.
                  </p>
                </div>
              </div>
              <p className="mt-2 mx-4 text-base leading-6 text-charcoal">
                Violation of any prohibition empowers CityRide to instantly
                disable ignition via remote encrypted telematics and effect
                immediate vehicle repossession without refund.
              </p>
            </ClauseCard>
            <ClauseCard
              id="Data-Protection-&-Privacy"
              number="10"
              title="Data Protection & Privacy"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  TELEMETRY & CONFIDENTIALITY
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                CityRide upholds Swiss-grade discretion for all high-profile
                clients, dignitaries, and private executives. Concurrently, our
                vehicles employ sophisticated onboard telemetry systems to
                monitor drivetrain vitals and preserve security.
              </p>
              <ul className="mt-6 space-y-4 sm:mx-4 sm:pl-2">
                <li className="flex items-start gap-2 text-sm">
                  <Lock className="h-4 w-4 shrink-0 text-gold-ink" />
                  <p>
                    <span className="font-heading font-bold">
                      Encrypted Geolocation:
                    </span>{" "}
                    Telematics log coordinates exclusively for geofence security
                    and stolen vehicle recovery. Data is strictly sealed and
                    never monetized.
                  </p>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Lock className="h-4 w-4 shrink-0 text-gold-ink" />
                  <p>
                    <span className="font-heading font-bold">
                      Mechanical Telemetry:
                    </span>{" "}
                    Real-time engine temperatures, oil pressures, RPM peaks, and
                    tire pressures are monitored to preempt mechanical faults.
                  </p>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Lock className="h-4 w-4 shrink-0 text-gold-ink" />
                  <p>
                    <span className="font-heading font-bold">
                      Client Non-Disclosure Guarantee:
                    </span>{" "}
                    All personal identities, itineraries, drop-off locations,
                    and companion records are permanently purged after statutory
                    accounting requirements expire.
                  </p>
                </li>
              </ul>
            </ClauseCard>
            <ClauseCard
              id="Concierge-&-Legal-Contact"
              number="11"
              title="Concierge & Legal Contact"
              label={
                <span className="ml-auto rounded px-2 py-1 text-sm text-gold-ink font-bold uppercase">
                  CREDENTIAL CRITERIA
                </span>
              }
            >
              <p className="mt-2 mx-4 text-md leading-6 text-charcoal">
                For statutory service of notice, corporate leasing governance
                questions, or customized contractual riders for long-term
                private charters, direct all formal correspondence to:
              </p>
              <div className="my-2 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-canvas p-4">
                  <p className="text-xs font-bold uppercase text-gold-ink">
                    Office of Legal Counsel
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    CityRide Global Holdings LLC
                  </p>
                  <p className="mt-1 text-sm">
                    Nablus, Al-najah University, Faculty of Science (Temporary.)
                  </p>
                </div>
                <div className="rounded-lg bg-canvas p-4">
                  <p className="text-xs font-bold uppercase text-gold-ink">
                    Direct Communication
                  </p>
                  <p className="flex gap-1 mt-1 text-[14px] font-bold">
                    <Mail className="h-4 w-4 shrink-0 text-gold-ink" />
                    legal@cityride.com
                  </p>
                  <p className="flex gap-1 mt-1 text-[14px] font-bold">
                    <Phone className="h-4 w-4 shrink-0 text-gold-ink" />
                    +9702335689
                  </p>
                </div>
              </div>
            </ClauseCard>
          </ul>
        </div>
      </section>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mt-2 mx-4 sm:mx-6 lg:mx-12 min-[1440px]:mx-auto max-w-[1344px] mb-8 rounded-lg bg-gradient-to-r from-primary via-primary to-charcoal p-6 text-white shadow-lg">
        <div className="mt-2 sm:mx-4">
          <p className="flex items-center gap-1 text-gold text-[13px]">
            <CircleHelp className="h-4 w-4 shrink-0 text-gold" />
            24/7 DEDICATED RESOLUTION
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold">
            Need clarification on our terms?
          </h2>
          <p className="mt-2 text-canvas/75 text-base">
            Contact our concierge team for help with rental terms, insurance
            requirements, or delivery arrangements.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0 mx-auto">
          <Link
            to="/popular-questions"
            className="flex items-center gap-1 whitespace-nowrap bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-gold-hover"
          >
            <SquareLetterQ className="h-4 w-4 shrink-0" />
            View Client FAQ
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-1 whitespace-nowrap bg-gold px-4 py-2 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-gold-hover"
          >
            <Phone className="h-4 w-4 shrink-0" />
            Contact Concierge
          </Link>
        </div>
      </div>
    </main>
  );
}
export default Terms;
