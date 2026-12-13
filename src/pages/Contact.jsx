import { House, Phone, Mail, ShieldCheck, MapPin, ParkingMeter, UserRound, Send, Headset } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

export default function Contact() {
  const [resultmessage, setResultMessage] = useState("");

  function send(event) {
    event.preventDefault();
    const contactform = event.currentTarget;

    const fullname = contactform.elements.fullname.value.trim();
    const email = contactform.elements.email.value.trim();
    const phonenumber = contactform.elements.phonenumber.value.trim();
    const subject = contactform.elements.subject.value;
    const message = contactform.elements.message.value.trim();

    const body = [message, "", fullname, email, phonenumber].join("\n");
    window.location.href =
      "mailto:info@cityride.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    setResultMessage(
      "Continue in your email app. You can also email info@cityride.com directly.",
    );
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 py-7">

      {/* Part 1: Contact Header */}
      <div className="flex items-center gap-2 text-sm text-charcoal/80">
        <House className="w-4 h-4" />
        <Link to="/">Home</Link>
        <span>/</span>
        <span className="font-semibold text-primary">Contact Us</span>
      </div>

      <section className="my-10 py-5">

        <span className="bg-surface-strong text-gold-ink text-xs font-bold px-3 py-1 rounded-full"> VIP CONCIERGE &
          DISPATCH</span>

        <h1 className="text-3xl sm:text-5xl font-bold font-heading mt-4">Let's Talk About Your Next Journey.</h1>

        <p className="text-lg text-charcoal/80 mt-3 md:w-2/3"> Whether you need a bespoke multi-city tour, private jet tarmac
          handover, or corporate executive fleet allocation, our concierges are at your service 24/7. </p>

      </section>

      {/* Part 2: Contact Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Phone */}
        <div className="bg-white rounded-lg p-6 flex flex-col">

          <div className="bg-surface-strong rounded-sm p-3 w-12">
            <Phone className="w-6 h-6" />
          </div>

          <p className="text-xs font-bold tracking-wider text-gold-ink mt-4"> DIRECT VIP PHONE</p>
          <p className="text-xl font-semibold mt-2">+970 599 564</p>
          <p className="text-sm text-charcoal/80 mt-2"> Direct VIP line available 24 hours a day, 7 days a week. </p>
          <div className="flex items-center justify-between mt-auto pt-8">
            <span className="text-sm font-semibold text-gold-ink"> Priority Connect </span>

            <span className="w-2 h-2 rounded-full bg-green-500"></span>
          </div>

        </div>

        {/* Email */}
        <div className="bg-white rounded-lg p-6 flex flex-col">

          <div className="bg-surface-strong rounded-sm p-3 w-12">
            <Mail className="w-6 h-6" />
          </div>

          <p className="text-xs font-bold tracking-wider text-gold-ink mt-4"> CONCIERGE EMAIL</p>

          <p className="text-xl font-semibold mt-2">info@cityride.com</p>

          <p className="text-sm text-charcoal/80 mt-2">Average response time under 15 minutes by senior fleet managers.</p>

          <div className="flex items-center justify-between mt-auto pt-8">
            <span className="text-sm font-semibold"> &lt; 15m Response</span>

            <ShieldCheck className="w-4 h-4 text-gold-ink" />
          </div>

        </div>

        {/* Location */}
        <div className="bg-white rounded-lg p-6 flex flex-col">

          <div className="bg-surface-strong rounded-sm p-3 w-12">
            <MapPin className="w-6 h-6" />
          </div>

          <p className="text-xs font-bold tracking-wider text-gold-ink mt-4">FLAGSHIP SHOWROOM</p>

          <p className="text-xl font-semibold mt-2">Nablus</p>

          <p className="text-sm text-charcoal/80 mt-2"> Palestine. Showroom hours are listed below.</p>

          <div className="flex items-center justify-between mt-auto pt-8">
            <span className="text-sm font-semibold">Valet & Lounge Access</span>

            <ParkingMeter className="w-5 h-5 text-gold-ink" />
          </div>

        </div>

      </section>

      {/* Part 3: Message and Showroom */}
      <section className="flex flex-col lg:flex-row items-start gap-6 my-10">

        {/* Part 3.1: Direct Message */}
        <section className="bg-white rounded-lg p-5 md:p-8 w-full lg:w-3/5">

          <p className="text-xs font-bold text-gold-ink tracking-wider"> PRIORITY TRANSMISSION </p>

          <h2 className="text-2xl sm:text-4xl font-bold mt-2">Direct Message / Inquiry</h2>

          <p className="text-charcoal/80 mt-2"> Specify your automotive criteria. Our dispatch desk responds via your designated
            contact channel. </p>

          <form id="contactform" onSubmit={send} className="mt-6">

            <div className="grid sm:grid-cols-2 gap-4">

              {/* Full Name */}
              <div className="flex flex-col gap-2">

                <label htmlFor="fullname" className="text-sm font-semibold">
                  Full Name <span className="text-red-600">*</span>
                </label>

                <div className="bg-surface rounded-sm p-3 flex items-center gap-3">
                  <UserRound className="w-5 h-5 text-slate shrink-0" />

                  <input id="fullname" type="text" name="full_name" placeholder="Lord Sterling Hayes"
                    className="bg-transparent w-full text-sm" aria-label="Full Name" required />
                </div>

              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">

                <label htmlFor="email" className="text-sm font-semibold"> Corporate / Personal Email <span
                    className="text-red-600">*</span></label>

                <div className="bg-surface rounded-sm p-3 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate shrink-0" />

                  <input id="email" type="email" name="email" placeholder="Email" className="bg-transparent w-full text-sm"
                    aria-label="Email" required />
                </div>

              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-2">

                <label htmlFor="phonenumber" className="text-sm font-semibold">Phone Number <span className="text-red-600">*</span></label>

                <div className="bg-surface rounded-sm p-3 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate shrink-0" />

                  <input id="phonenumber" type="tel" name="phone" placeholder="+1 (310) 555-0199" className="bg-transparent w-full text-sm"
                    aria-label="Phone Number" required />
                </div>

              </div>

              {/* Inquiry Subject */}
              <div className="flex flex-col gap-2">

                <label htmlFor="subject" className="text-sm font-semibold"> Inquiry Subject <span className="text-red-600">*</span></label>

                <select id="subject" name="subject" aria-label="Inquiry Subject" className="bg-surface rounded-sm p-3 w-full text-sm"
                  required>
                  <option>Vehicle Reservation Inquiry</option>
                  <option>Chauffeur Service</option>
                  <option>Booking Modification</option>
                  <option>General Inquiry</option>
                </select>

              </div>

            </div>

            {/* Message */}
            <div className="flex flex-col gap-2 mt-5">

              <label htmlFor="message" className="text-sm font-semibold"> Message / Requirements <span className="text-red-600">*</span> </label>

              <textarea id="message" name="message" rows="7" className="bg-surface rounded-sm p-4 w-full text-sm"
                placeholder="Please describe your preferred dates, delivery location, or special requests..."
                aria-label="Message / Requirements" required></textarea>

            </div>

            {/* Send Message */}
            <div className="flex flex-wrap items-center gap-4 mt-5">

              <button type="submit"
                className="bg-gold rounded-sm px-6 py-4 font-semibold flex items-center gap-3 shrink-0"> Send Message <Send className="w-5 h-5" /> </button>

              <div className="flex items-center gap-2">

                <Headset className="w-5 h-5 text-gold-ink shrink-0" />

                <p id="resultmessage" role="status" className="text-sm text-charcoal/80"> {resultmessage || "Continue in your email app to send your inquiry."} </p>

              </div>

            </div>

          </form>

        </section>

        {/* Part 3.2: Right Side */}
        <div className="w-full lg:flex-1 space-y-4">

          {/* Hours of Operation */}
          <section className="bg-white rounded-lg p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-bold text-gold-ink tracking-wider">HOURS OF OPERATION</p>

                <h2 className="text-xl font-semibold mt-1"> Showroom & Concierge</h2>
              </div>

              <span className="bg-surface-strong rounded-full px-3 py-1 text-xs font-bold">LOCAL TIME</span>

            </div>

            <div className="flex items-center justify-between border-b border-primary/10 py-4 mt-3">
              <p className="text-sm">Monday - Friday</p>
              <p className="text-sm font-semibold">07:00 AM - 10:00 PM</p>
            </div>

            <div className="flex items-center justify-between border-b border-primary/10 py-4">
              <p className="text-sm">Saturday - Sunday</p>
              <p className="text-sm font-semibold">08:00 AM - 09:00 PM</p>
            </div>

            <div className="flex items-center justify-between py-4">

              <div className="flex items-center gap-2">
                <span className="bg-green-500 w-2 h-2 rounded-full"></span>
                <p className="text-sm font-semibold">Roadside & Delivery Dispatch</p>
              </div>

              <p className="text-sm font-bold text-gold-ink"> 24/7 Uninterrupted </p>

            </div>

          </section>
          {/*  Map and Delivery

  <section class="bg-white rounded-lg">

      <div class="p-5 flex items-center justify-between">

          <div>
              <p class="text-xs font-bold text-amber-800 tracking-wider">
                  PRIMARY DEPOT
              </p>

              <h2 class="text-xl font-semibold mt-1">
                  Beverly Hills Flagship
              </h2>
          </div>

          <i data-lucide="compass" class="w-6 h-6 text-amber-800"></i>

      </div>

      <iframe src="https://maps.google.com/maps?q=450%20Rodeo%20Drive%20Beverly%20Hills&t=&z=13&output=embed"
          class="w-full h-56" title="Beverly Hills Flagship Map" loading="lazy">
      </iframe>

      <div class="bg-slate-900 text-white p-4 flex items-center justify-between gap-3">

          <div>
              <p class="font-semibold">VIP Private Valet Entrance</p>
              <p class="text-xs text-gray-300 mt-1">
                  Via Dayton Way subterranean lounge
              </p>
          </div>

          <a href="https://www.google.com/maps/dir/?api=1&amp;destination=450+Rodeo+Drive+Beverly+Hills"
              target="_blank" rel="noopener"
              class="bg-[#d6b477] text-black px-4 py-2 rounded-sm text-sm font-semibold shrink-0">
              Get Route
          </a>

      </div>

      <div class="grid grid-cols-2 gap-3 p-4">

          <div class="bg-[#eef1fc] p-3 flex items-center gap-2 rounded-sm">
              <i data-lucide="plane" class="w-5 h-5 text-amber-800"></i>
              <p class="text-xs">LAX: 25 min direct</p>
          </div>

          <div class="bg-[#eef1fc] p-3 flex items-center gap-2 rounded-sm">
              <i data-lucide="plane" class="w-5 h-5 text-amber-800"></i>
              <p class="text-xs">Van Nuys FBO: 20 min</p>
          </div>

      </div>

  </section>

  <section class="bg-[#e0e9f9] rounded-lg p-4 flex items-center gap-3">

      <div class="bg-[#d6b477] rounded-lg p-3 shrink-0">
          <i data-lucide="shield-check" class="w-5 h-5"></i>
      </div>

      <div>
          <h3 class="text-sm font-bold">Guaranteed Delivery Protocols</h3>

          <p class="text-xs text-gray-600 mt-1">
              Exclusive concierge and vehicle delivery services
              available for private clients.
          </p>
      </div>

  </section>

  */}
        </div>

      </section>

      {/* Part 4: Frequently Asked Questions */}
      <section className="my-10 py-5">

        <div className="text-center">
          <p className="text-xs font-bold text-gold-ink tracking-wider">CLEAR ANSWERS</p>
          <h2 className="text-2xl sm:text-4xl font-bold mt-3"> Frequently Asked Questions </h2>
          <p className="text-sm text-charcoal/80 mt-3 mx-auto max-w-2xl">
            Everything you need to know about our luxury bespoke automobile
            reservations and concierge policies.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-2 mt-10">
          <details open className="bg-white rounded-lg p-5">
            <summary className="cursor-pointer font-semibold">What is required to reserve a supercar or luxury vehicle?
            </summary>

            <p className="text-sm text-charcoal/80 mt-5">
              Drivers must be at least 25 years of age with a valid
              government-issued driver's license (or International
              Driving Permit for overseas guests). We also require
              an active full-coverage automotive insurance policy
              and a major credit card for security deposit pre-authorization.
            </p>

          </details>

          <details className="bg-white rounded-lg p-5">
            <summary className="cursor-pointer font-semibold"> Do you deliver directly to airports or private FBOs?</summary>
            <p className="text-sm text-charcoal/80 mt-5">
              Yes, we offer vehicle delivery to airports,
              private terminals, and selected locations.
            </p>
          </details>

          <details className="bg-white rounded-lg p-5">

            <summary className="cursor-pointer font-semibold">Can I hire a professional chauffeur instead of driving myself?
            </summary>

            <p className="text-sm text-charcoal/80 mt-5">
              Yes, you can request a professional chauffeur
              when making your reservation.
            </p>

          </details>

          <details className="bg-white rounded-lg p-5">

            <summary className="cursor-pointer font-semibold"> What is your cancellation and modification policy?</summary>

            <p className="text-sm text-charcoal/80 mt-5">
              You can contact our team to request a cancellation
              or modification of your reservation.
            </p>

          </details>

        </div>

      </section>

      {/* Part 5: Urgent Departure */}
      <section className="bg-primary text-white rounded-xl p-5 md:p-8 my-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

        <div className="flex-1">

          <p className="text-xs font-bold text-gold tracking-wider"> IMMEDIATE AVAILABILITY</p>

          <h2 className="text-2xl sm:text-4xl font-bold mt-3"> Require an urgent departure today?</h2>

          <p className="text-sm text-canvas/75 mt-3"> Speak directly with our senior dispatch controller for immediate vehicle
            allocation. </p>

        </div>

        <div className="grid gap-3 text-center min-[440px]:grid-cols-2 lg:shrink-0">

          <a href="mailto:info@cityride.com"
            className="bg-gold text-primary rounded-sm px-5 py-3 text-sm font-semibold flex items-center justify-center gap-2">Email Concierge </a>

          <Link to="/cars" className="bg-charcoal text-white rounded-sm px-5 py-3 text-sm font-semibold">Browse All
            Cars</Link>

        </div>

      </section>

    </main>
  );
}
