import { useState } from "react";
import { CheckCircle, SendHorizontal } from "lucide-react";
export default function BookingContact() {
  const [message, setMessage] = useState("");
  function compose(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body =
      data.get("message") +
      "\n\n" +
      data.get("contactName") +
      " · " +
      data.get("contactEmail");
    window.location.href =
      "mailto:info@cityride.com?subject=CityRide%20reservation%20question&body=" +
      encodeURIComponent(body);
    setMessage(
      "Continue in your email app, or email info@cityride.com directly.",
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-5 py-10 grid md:grid-cols-2 gap-6 items-start">
      <section
        id="About"
        className="bg-white rounded-lg border border-slate-200 p-6 md:p-7"
      >
        <h2 className="text-2xl font-semibold font-[Manrope,Arial,sans-serif]">
          About CityRide
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          CityRide is a car rental service that offers comfortable and reliable
          vehicles for different needs. Our goal is to provide customers with a
          simple and convenient car rental experience.
        </p>
        <h3 className="mt-6 mb-4 font-semibold">Why Choose CityRide?</h3>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex items-center gap-2">
            <CheckCircle
              className="w-4 h-4 text-amber-700"
              aria-hidden="true"
            />{" "}
            Easy Online Booking
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle
              className="w-4 h-4 text-amber-700"
              aria-hidden="true"
            />{" "}
            Wide Selection of Vehicles
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle
              className="w-4 h-4 text-amber-700"
              aria-hidden="true"
            />{" "}
            Flexible Pickup and Return
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle
              className="w-4 h-4 text-amber-700"
              aria-hidden="true"
            />{" "}
            Customer Support
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle
              className="w-4 h-4 text-amber-700"
              aria-hidden="true"
            />{" "}
            Additional Rental Services
          </li>
        </ul>
      </section>
      <section
        id="Contact"
        className="bg-white rounded-lg border border-slate-200 p-6 md:p-7"
      >
        <h2 className="text-2xl font-semibold font-[Manrope,Arial,sans-serif]">
          Contact Us
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          If you have questions about our cars or reservations, you can contact
          the CityRide team.
        </p>
        <h3 className="mt-5 mb-4 font-semibold">Send Us a Message</h3>
        <form id="contactForm" className="space-y-4 text-sm" onSubmit={compose}>
          <div>
            <label htmlFor="contactName" className="block mb-2 font-medium">
              Your Name:
            </label>
            <input
              type="text"
              id="contactName"
              name="contactName"
              required
              className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
            />
          </div>
          <div>
            <label htmlFor="contactEmail" className="block mb-2 font-medium">
              Email:
            </label>
            <input
              type="email"
              id="contactEmail"
              name="contactEmail"
              required
              className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-2 font-medium">
              Message:
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
              className="w-full rounded bg-[#edf1fb] border border-transparent p-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
            ></textarea>
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 rounded bg-[#D9AE63] px-5 py-3 font-semibold transition-all duration-300 hover:bg-amber-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
          >
            Open email draft{" "}
            <SendHorizontal className="w-4 h-4" aria-hidden="true" />
          </button>
          <p role="status" className="text-sm">
            {message}
          </p>
        </form>
      </section>
    </div>
  );
}
