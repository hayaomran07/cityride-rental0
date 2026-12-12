import FleetPhoto from "../components/FleetPhoto";
import { Link } from "react-router";
import { demoEmail, passwordRules } from "../hooks/useDemoAccount";
import { useState } from "react";
export default function Register() {
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    const f = e.currentTarget,
      d = new FormData(f);
    if (String(d.get("email")).trim().toLowerCase() === demoEmail)
      return setMessage("That email belongs to the demo account.");
    if (!passwordRules(d.get("password")).every(Boolean))
      return setMessage(
        "Use at least eight characters, an uppercase letter, a number and a symbol.",
      );
    if (d.get("password") !== d.get("confirmPassword"))
      return setMessage("The passwords do not match.");
    if (!/^\d{7,12}$/.test(String(d.get("phone")).replace(/[\s()-]/g, "")))
      return setMessage("Enter a valid phone number.");
    f.reset();
    setMessage("Account created successfully");
  }
  return (
    <>
      <Link
        to="/"
        className="absolute z-30 right-3 top-2 rounded bg-white/95 px-3 py-1 text-xs text-primary shadow-sm"
      >
        CityRide Home
      </Link>
      <main className="w-full min-h-screen">
        <section className="w-full max-w-[1440px] min-h-screen mx-auto grid grid-cols-1 lg:grid-cols-12 bg-white shadow-2xl">
          <section className="lg:col-span-5 flex flex-col justify-between p-6 lg:p-12 bg-white">
            <header
              id="header"
              className="flex items-center justify-between mb-8"
            >
              <h2 className="text-2xl font-bold text-[#141C2B]">• CityRide</h2>
              <p className="text-xs font-bold text-[#755A26] bg-[#EFF4FF] px-3 py-2 rounded">
                TERMINAL 07
              </p>
            </header>
            <section id="welcome" className="mb-7">
              <h1 className="text-3xl font-bold text-[#141C2B] mb-3">
                Create Your Account
              </h1>
              <p className="text-sm text-[#45474C]">
                Join CityRide to unlock exclusive fleet access,
                <br />
                streamlined reservations, and dedicated chauffeur
                <br />
                concierge.
              </p>
            </section>
            <form className="space-y-4" onSubmit={submit}>
              <section className="gap-4">
                <section id="first">
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold text-[#141C2B] mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Haya"
                    required
                    className="w-full h-12 px-4 rounded bg-[#EFF4FF] text-sm focus:ring-1 focus:ring-[#755A26]"
                  />
                </section>
                <section id="last">
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold text-[#141C2B] mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Vance"
                    required
                    className="w-full h-12 px-4 rounded bg-[#EFF4FF] text-sm focus:ring-[#755A26]"
                  />
                </section>
              </section>
              <section>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#141C2B] mb-2"
                >
                  Corporate or Personal Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="vancej07@gmail.com"
                  required
                  className="w-full h-12 px-4 rounded bg-[#EFF4FF] text-sm focus:ring-[#755A26]"
                />
              </section>
              <section>
                <label
                  htmlFor="countryCode"
                  className="block text-sm font-semibold text-[#141C2B] mb-2"
                >
                  Mobile Phone Number
                </label>
                <section className="flex gap-2">
                  <select
                    id="countryCode"
                    name="countryCode"
                    className="w-32 h-12 px-3 rounded bg-[#EFF4FF] text-sm"
                  >
                    <option value="+970">Palestine +970</option>
                    <option value="+972">Israel +972</option>
                  </select>
                  <input
                    aria-label="Mobile phone number"
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="5 ********"
                    required
                    className="w-full h-12 px-4 rounded bg-[#EFF4FF] text-sm focus:ring-[#755A26]"
                  />
                </section>
              </section>
              <section>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-[#141C2B] mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  minLength="8"
                  required
                  className="w-full h-12 px-4 rounded bg-[#EFF4FF] text-sm focus:ring-[#755A26]"
                />
                <p className="text-xs text-[#45474C] mt-2">
                  At least 8 characters, one uppercase letter, one number and
                  one symbol
                </p>
              </section>
              <section>
                <label
                  htmlFor="confirm"
                  className="block text-sm font-semibold text-[#141C2B] mb-2"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirm"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  minLength="8"
                  required
                  className="w-full h-12 px-4 rounded bg-[#EFF4FF] text-sm focus:ring-[#755A26]"
                />
              </section>
              <section id="agree">
                <input
                  type="checkbox"
                  aria-label="I agree to the CityRide terms and driver requirements"
                  id="terms"
                  name="terms"
                  required
                  className="mt-1"
                />
                <span className="text-xs text-[#45474C]">
                  I agree to the{" "}
                  <Link className="underline" to="/terms">
                    CityRide Master Terms of Service
                  </Link>
                  , Privacy
                  <br />
                  Policy, and Driver Qualification Standards (Age 25+).
                </span>
              </section>
              <section id="Receive">
                <label className="flex items-start gap-3">
                  <input type="checkbox" name="Receive" className="mt-1" />
                  <span className="text-xs text-[#45474C]">
                    Receive curated invitations to new exotic fleet arrivals and
                    <br />
                    private track events.
                  </span>
                </label>
              </section>
              <section id="create-account">
                <button
                  type="submit"
                  className="w-full h-12 rounded bg-[#FFDB9B] text-[#141C2B] font-semibold hover:bg-[#E5C283]"
                >
                  Create Account →
                </button>
              </section>
              <p role="status" className="mt-3 text-sm font-semibold">
                {message}
              </p>
            </form>
            <section id="signin" className="mt-7 pt-5">
              <p className="text-sm text-[#45474C]">
                Already have a CityRide account?
                <Link
                  to="/login"
                  className="font-semibold text-[#141C2B] underline hover:text-[#755A26]"
                >
                  Sign In
                </Link>
              </p>
            </section>
          </section>

          <section className="lg:col-span-7 relative min-h-[650px] lg:min-h-screen flex flex-col justify-between p-6 lg:p-10 bg-[#141C2B]">
            <FleetPhoto
              slug="aston-martin-dbx707"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/15"
            />
            <section className="relative z-10 flex items-center justify-between">
              <section
                id="ASTON"
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#141C2B]/70"
              >
                <p className="text-xs font-bold text-white">CITYRIDE FLEET</p>
              </section>
            </section>

            <section className="relative z-10 my-auto py-12 max-w-lg">
              <section id="information">
                <p className="inline-block px-3 py-2 bg-[#755A26] text-white text-xs rounded mb-5">
                  CITYRIDE SANCTUARY
                </p>
                <h2 className="text-4xl font-bold text-white">
                  “Your Journey.
                  <br />
                  Your Rules.”
                </h2>
                <p className="text-sm text-[#DBE2F8] mt-5">
                  Engineered autonomy meets white-glove logistics. Take
                  possession of flawless machinery anywhere along the western
                  seaboard.
                </p>
              </section>
            </section>

            <section className="relative z-10 grid gap-3 sm:grid-cols-3">
              <section
                id="Guaranteed"
                className="p-4 rounded bg-[#141C2B]/80 border border-white/10"
              >
                <h3 className="text-sm font-bold text-white">
                  Guaranteed Chassis
                </h3>
                <p className="text-xs text-[#DBE2F8] mt-2 leading-5">
                  Exact VIN matching down
                  <br />
                  to interior bespoke stitch.
                </p>
              </section>
              <section
                id="Terminal"
                className="p-4 rounded bg-[#141C2B]/80 border border-white/10"
              >
                <h3 className="text-sm font-bold text-white">
                  Terminal Handover
                </h3>
                <p className="text-xs text-[#DBE2F8] mt-2">
                  Tarmac-side or FBO
                  <br />
                  keyless transfer upon
                  <br />
                  landing.
                </p>
              </section>
              <section
                id="concierge"
                className="p-4 rounded bg-[#141C2B]/80 border border-white/10"
              >
                <h3 className="text-sm font-bold text-white">24/7 Concierge</h3>
                <p className="text-xs text-[#DBE2F8] mt-2">
                  Discreet private line to our
                  <br />
                  fleet operational desk.
                </p>
              </section>
            </section>
          </section>
        </section>
      </main>
    </>
  );
}
