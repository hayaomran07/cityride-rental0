import { CheckCircle, SendHorizontal } from "lucide-react";
import { useState } from "react";

export default function BookingContact() {
  const [message, setMessage] = useState("");

  // Contact form
  function compose(event) {
    event.preventDefault();

    const contactForm = event.currentTarget;
    const data = new FormData(contactForm);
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
    <div className="bg-surface">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-10 grid md:grid-cols-2 gap-6 items-start">
            <section id="About" className="bg-white rounded-lg border border-primary/10 p-6 md:p-7">
                <h2 className="text-2xl font-semibold font-[Manrope,Arial,sans-serif]">About CityRide</h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                    CityRide is a car rental service that offers comfortable and reliable vehicles for different needs.
                    Our goal is to provide customers with a simple and convenient car rental experience.
                </p>
                <h3 className="mt-6 mb-4 font-semibold">Why Choose CityRide?</h3>
                <ul className="space-y-3 text-sm text-charcoal/80">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-gold-ink" /> Easy Online Booking</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-gold-ink" /> Wide Selection of Vehicles</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-gold-ink" /> Flexible Pickup and Return</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-gold-ink" /> Customer Support</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-gold-ink" /> Additional Rental Services</li>
                </ul>
            </section>

            <section id="Contact" className="bg-white rounded-lg border border-primary/10 p-6 md:p-7">
                <h2 className="text-2xl font-semibold font-[Manrope,Arial,sans-serif]">Contact Us</h2>
                <p className="mt-3 text-sm text-charcoal/80">If you have questions about our cars or reservations, you can contact the CityRide team.</p>
                <h3 className="mt-5 mb-4 font-semibold">Send Us a Message</h3>
                <form id="contactForm" onSubmit={compose} className="space-y-4 text-sm">
                    <div>
                        <label htmlFor="contactName" className="block mb-2 font-medium">Your Name:</label>
                        <input type="text" id="contactName" name="contactName" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                    </div>
                    <div>
                        <label htmlFor="contactEmail" className="block mb-2 font-medium">Email:</label>
                        <input type="email" id="contactEmail" name="contactEmail" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block mb-2 font-medium">Message:</label>
                        <textarea id="message" name="message" rows="4" required className="w-full rounded bg-surface border border-transparent p-3 outline-none transition-colors duration-300 focus:border-gold"></textarea>
                    </div>
                    <button type="submit" className="flex items-center gap-2 rounded bg-gold px-5 py-3 font-semibold transition-all duration-300 hover:bg-gold-hover hover:-translate-y-0.5 hover:shadow-md active:scale-95">Send Message <SendHorizontal className="w-4 h-4" /></button>
                    <p id="contactMessage" role="status" className="text-sm">{message}</p>
                </form>
            </section>
        </div>
    </div>
  );
}
