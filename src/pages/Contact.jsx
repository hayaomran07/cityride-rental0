import { Link } from "react-router";
import { useState } from "react";
import FleetPhoto from "../components/FleetPhoto";
import {
  Headset,
  House,
  Mail,
  MapPin,
  ParkingMeter,
  Phone,
  Send,
  ShieldCheck,
  UserRound,
} from "lucide-react";
export default function Contact() {
  const [message, setMessage] = useState("");
  function send(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      data.get("message"),
      "",
      data.get("full_name"),
      data.get("email"),
      data.get("phone"),
    ].join("\n");
    window.location.href =
      "mailto:info@cityride.com?subject=" +
      encodeURIComponent(data.get("subject")) +
      "&body=" +
      encodeURIComponent(body);
    setMessage(
      "Continue in your email app. You can also email info@cityride.com directly.",
    );
  }
  return (
    <>
      <main className="mx-auto max-w-7xl px-4 py-7">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <House className="w-4 h-4" aria-hidden="true" />
          <Link to="/">Home</Link>
          <span>/</span>
          <span className="font-semibold text-black">Contact Us</span>
        </div>
        <section className="my-10 py-5">
          <span className="bg-[#e0e9f9] text-[#755A26] text-xs font-bold px-3 py-1 rounded-full">
            {" "}
            VIP CONCIERGE &amp; DISPATCH
          </span>
          <h1 className="text-5xl font-bold font-heading mt-4">
            Let's Talk About Your Next Journey.
          </h1>
          <p className="text-lg text-gray-600 mt-3 max-w-3xl">
            {" "}
            Whether you need a bespoke multi-city tour, private jet tarmac
            handover, or corporate executive fleet allocation, our concierges
            are at your service 24/7.{" "}
          </p>
        </section>

        <section className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 flex flex-col">
            <div className="bg-[#e0e9f9] rounded-sm p-3 w-12">
              <Phone className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold tracking-wider text-[#755A26] mt-4">
              {" "}
              DIRECT VIP PHONE
            </p>
            <p className="text-xl font-semibold mt-2">+970 599 564</p>
            <p className="text-sm text-gray-600 mt-2">
              {" "}
              Direct VIP line available 24 hours a day, 7 days a week.{" "}
            </p>
            <div className="flex items-center justify-between mt-auto pt-8">
              <span className="text-sm font-semibold text-[#755A26]">
                {" "}
                Priority Connect{" "}
              </span>
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 flex flex-col">
            <div className="bg-[#e0e9f9] rounded-sm p-3 w-12">
              <Mail className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold tracking-wider text-[#755A26] mt-4">
              {" "}
              CONCIERGE EMAIL
            </p>
            <p className="text-xl font-semibold mt-2">info@cityride.com</p>
            <p className="text-sm text-gray-600 mt-2">
              Average response time under 15 minutes by senior fleet managers.
            </p>
            <div className="flex items-center justify-between mt-auto pt-8">
              <span className="text-sm font-semibold"> &lt; 15m Response</span>
              <ShieldCheck
                className="w-4 h-4 text-[#755A26]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 flex flex-col">
            <div className="bg-[#e0e9f9] rounded-sm p-3 w-12">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold tracking-wider text-[#755A26] mt-4">
              FLAGSHIP SHOWROOM
            </p>
            <p className="text-xl font-semibold mt-2">Nablus</p>
            <p className="text-sm text-gray-600 mt-2">
              {" "}
              Palestine. Showroom hours are listed below.
            </p>
            <div className="flex items-center justify-between mt-auto pt-8">
              <span className="text-sm font-semibold">
                Valet &amp; Lounge Access
              </span>
              <ParkingMeter
                className="w-5 h-5 text-[#755A26]"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-6 my-10 lg:grid-cols-[3fr_2fr]">
          <section className="bg-white rounded-lg p-5 md:p-8 min-w-0">
            <p className="text-xs font-bold text-[#755A26] tracking-wider">
              {" "}
              PRIORITY TRANSMISSION{" "}
            </p>
            <h2 className="text-4xl font-bold mt-2">
              Direct Message / Inquiry
            </h2>
            <p className="text-gray-600 mt-2">
              {" "}
              Specify your automotive criteria. Our dispatch desk responds via
              your designated contact channel.{" "}
            </p>
            <form id="contactform" className="mt-6" onSubmit={send}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <div className="bg-[#EFF4FF] rounded-sm p-3 flex items-center gap-3">
                    <UserRound
                      className="w-5 h-5 text-gray-500 shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      id="fullname"
                      type="text"
                      name="full_name"
                      placeholder="Lord Sterling Hayes"
                      className="bg-transparent w-full text-sm"
                      aria-label="Full Name"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">
                    {" "}
                    Corporate / Personal Email{" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <div className="bg-[#EFF4FF] rounded-sm p-3 flex items-center gap-3">
                    <Mail
                      className="w-5 h-5 text-gray-500 shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Email"
                      className="bg-transparent w-full text-sm"
                      aria-label="Email"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <div className="bg-[#EFF4FF] rounded-sm p-3 flex items-center gap-3">
                    <Phone
                      className="w-5 h-5 text-gray-500 shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      id="phonenumber"
                      type="tel"
                      name="phone"
                      placeholder="+1 (310) 555-0199"
                      className="bg-transparent w-full text-sm"
                      aria-label="Phone Number"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">
                    {" "}
                    Inquiry Subject <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    aria-label="Inquiry Subject"
                    className="bg-[#EFF4FF] rounded-sm p-3 w-full text-sm"
                    required
                  >
                    <option>Vehicle Reservation Inquiry</option>
                    <option>Chauffeur Service</option>
                    <option>Booking Modification</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-5">
                <label className="text-sm font-semibold">
                  {" "}
                  Message / Requirements{" "}
                  <span className="text-red-600">*</span>{" "}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="7"
                  className="bg-[#EFF4FF] rounded-sm p-4 w-full text-sm"
                  placeholder="Please describe your preferred dates, delivery location, or special requests..."
                  aria-label="Message / Requirements"
                  required
                ></textarea>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-5">
                <button
                  type="submit"
                  className="bg-[#d6b477] rounded-sm px-6 py-4 font-semibold flex items-center gap-3 shrink-0"
                >
                  Open email draft
                  <Send className="w-5 h-5" aria-hidden="true" />{" "}
                </button>
                <div className="flex items-center gap-2">
                  <Headset
                    className="w-5 h-5 text-[#755A26] shrink-0"
                    aria-hidden="true"
                  />
                  <p id="resultmessage" className="text-sm text-gray-600">
                    Review your draft in your email app before sending.
                  </p>
                </div>
              </div>
              <p role="status" className="mt-3 text-sm">
                {message}
              </p>
            </form>
          </section>

          <div className="flex-1 space-y-4">
            <section className="bg-white rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#755A26] tracking-wider">
                    HOURS OF OPERATION
                  </p>
                  <h2 className="text-xl font-semibold mt-1">
                    {" "}
                    Showroom &amp; Concierge
                  </h2>
                </div>
                <span className="bg-[#e0e9f9] rounded-full px-3 py-1 text-xs font-bold">
                  LOCAL TIME
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-200 py-4 mt-3">
                <p className="text-sm">Monday - Friday</p>
                <p className="text-sm font-semibold">07:00 AM - 10:00 PM</p>
              </div>
              <div className="flex items-center justify-between border-b border-gray-200 py-4">
                <p className="text-sm">Saturday - Sunday</p>
                <p className="text-sm font-semibold">08:00 AM - 09:00 PM</p>
              </div>
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-2">
                  <span className="bg-green-500 w-2 h-2 rounded-full"></span>
                  <p className="text-sm font-semibold">
                    Roadside &amp; Delivery Dispatch
                  </p>
                </div>
                <p className="text-sm font-bold text-[#755A26]">
                  {" "}
                  24/7 Uninterrupted{" "}
                </p>
              </div>
            </section>

            <FleetPhoto
              slug="aston-martin-dbx707"
              className="mt-4 aspect-video w-full rounded-lg object-cover"
            />
          </div>
        </section>

        <section className="my-10 py-5">
          <div className="text-center">
            <p className="text-xs font-bold text-[#755A26] tracking-wider">
              CLEAR ANSWERS
            </p>
            <h2 className="text-4xl font-bold mt-3">
              {" "}
              Frequently Asked Questions{" "}
            </h2>
            <p className="text-sm text-gray-600 mt-3 mx-auto max-w-2xl">
              Everything you need to know about our luxury bespoke automobile
              reservations and concierge policies.
            </p>
          </div>
          <div className="mx-auto max-w-3xl space-y-2 mt-10">
            <details open="" className="bg-white rounded-lg p-5">
              <summary className="cursor-pointer font-semibold">
                What is required to reserve a supercar or luxury vehicle?
              </summary>
              <p className="text-sm text-gray-600 mt-5">
                Drivers must be at least 25 years of age with a valid
                government-issued driver's license (or International Driving
                Permit for overseas guests). We also require an active
                full-coverage automotive insurance policy and a major credit
                card for security deposit pre-authorization.
              </p>
            </details>
            <details className="bg-white rounded-lg p-5">
              <summary className="cursor-pointer font-semibold">
                {" "}
                Do you deliver directly to airports or private FBOs?
              </summary>
              <p className="text-sm text-gray-600 mt-5">
                Yes, we offer vehicle delivery to airports, private terminals,
                and selected locations.
              </p>
            </details>
            <details className="bg-white rounded-lg p-5">
              <summary className="cursor-pointer font-semibold">
                Can I hire a professional chauffeur instead of driving myself?
              </summary>
              <p className="text-sm text-gray-600 mt-5">
                Yes, you can request a professional chauffeur when making your
                reservation.
              </p>
            </details>
            <details className="bg-white rounded-lg p-5">
              <summary className="cursor-pointer font-semibold">
                {" "}
                What is your cancellation and modification policy?
              </summary>
              <p className="text-sm text-gray-600 mt-5">
                You can contact our team to request a cancellation or
                modification of your reservation.
              </p>
            </details>
          </div>
        </section>

        <section className="bg-black text-white rounded-xl p-5 md:p-8 my-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex-1">
            <p className="text-xs font-bold text-[#d6b477] tracking-wider">
              {" "}
              IMMEDIATE AVAILABILITY
            </p>
            <h2 className="text-4xl font-bold mt-3">
              {" "}
              Require an urgent departure today?
            </h2>
            <p className="text-sm text-gray-300 mt-3">
              {" "}
              Speak directly with our senior dispatch controller for immediate
              vehicle allocation.{" "}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="mailto:info@cityride.com"
              className="bg-[#d6b477] text-black rounded-sm px-5 py-3 text-sm font-semibold flex items-center gap-2"
            >
              Email Concierge
            </a>
            <Link
              to="/cars"
              className="bg-gray-800 text-white rounded-sm px-5 py-3 text-sm font-semibold"
            >
              Browse All Cars
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
