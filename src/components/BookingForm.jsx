import BookingContact from "./BookingContact";
import {
  ArrowRight,
  Clock,
  Info,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import RentalSummary from "./RentalSummary";
export default function BookingForm({
  car,
  quote,
  pickup,
  dropoff,
  endLocation,
  fields,
  message,
  change,
  submit,
}) {
  return (
    <>
      <section id="Home" className="bg-[#111827] text-white">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-16">
          <p className="text-xs font-semibold tracking-widest text-[#D9AE63]">
            Welcome to CityRide
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold font-[Manrope,Arial,sans-serif] tracking-tight">
            Reserve Your Car
          </h1>
          <p className="mt-4 max-w-xl text-slate-300 leading-relaxed">
            Complete your rental details below. Choose your preferred vehicle,
            pickup location, rental dates, and additional services.
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Enjoy a comfortable and easy rental experience with CityRide.
          </p>
          <a
            href="#Booking"
            className="mt-6 inline-flex items-center gap-2 rounded bg-[#D9AE63] px-5 py-3 text-sm font-semibold text-slate-900 transition-all duration-300 hover:bg-amber-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
          >
            Book Your Car Now{" "}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
      <main id="Booking" className="max-w-7xl mx-auto px-5 py-10">
        <h1 className="text-3xl font-bold font-[Manrope,Arial,sans-serif]">
          Car Reservation
        </h1>
        <p className="mt-2 mb-7 text-sm text-slate-500">
          Please complete the following information to request a car.
        </p>
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-5">
            <section className="bg-white border border-slate-200 rounded-lg p-5">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Reservation Steps
              </h3>
              <ol className="grid sm:grid-cols-3 gap-4 text-sm">
                <li className="flex items-center gap-2 font-semibold">
                  <span className="bg-slate-900 text-white rounded-full w-7 h-7 flex items-center justify-center shrink-0">
                    1
                  </span>{" "}
                  Driver Information
                </li>
                <li className="flex items-center gap-2">
                  <span className="bg-[#edf1fb] text-slate-600 rounded-full w-7 h-7 flex items-center justify-center shrink-0">
                    2
                  </span>{" "}
                  Trip Details
                </li>
                <li className="flex items-center gap-2">
                  <span className="bg-[#edf1fb] text-slate-600 rounded-full w-7 h-7 flex items-center justify-center shrink-0">
                    3
                  </span>{" "}
                  Protection &amp; Confirmation
                </li>
              </ol>
            </section>

            <form id="bookingForm" className="space-y-5" onSubmit={submit}>
              <fieldset className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 md:p-7">
                <legend className="sr-only">Primary Driver Information</legend>
                <div className="flex items-start gap-3 mb-7">
                  <UserRound
                    className="w-10 h-10 p-2 rounded bg-[#edf1fb] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xl font-semibold font-[Manrope,Arial,sans-serif]">
                      1. Primary Driver Information
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Enter the details of the person renting the car.
                    </p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block mb-2 font-medium"
                    >
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="First Name"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.firstName}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block mb-2 font-medium"
                    >
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Last Name"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.lastName}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block mb-2 font-medium">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="example@email.com"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.email}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block mb-2 font-medium">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+970 59 000 0000"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.phone}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label htmlFor="license" className="block mb-2 font-medium">
                      Driver's License ID{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="license"
                      name="license"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.license}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="block mb-2 font-medium">
                      City <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="city"
                      name="city"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.city}
                      onChange={change}
                    >
                      <option value="">Select City</option>
                      <option value="Nablus">Nablus</option>
                      <option value="Ramallah">Ramallah</option>
                      <option value="Jenin">Jenin</option>
                      <option value="Hebron">Hebron</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="birthDate"
                      className="block mb-2 font-medium"
                    >
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      id="birthDate"
                      name="birthDate"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.birthDate}
                      onChange={change}
                    />
                  </div>
                </div>
                <p className="mt-5 flex items-start gap-2 text-xs text-slate-500">
                  <Info
                    className="w-4 h-4 text-amber-700 shrink-0"
                    aria-hidden="true"
                  />{" "}
                  Please bring your driving license and identification when
                  collecting the car.
                </p>
              </fieldset>

              <fieldset className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 md:p-7">
                <legend className="sr-only">
                  Trip Logistics &amp; Handover
                </legend>
                <div className="flex items-start gap-3 mb-7">
                  <MapPin
                    className="w-10 h-10 p-2 rounded bg-[#edf1fb] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xl font-semibold font-[Manrope,Arial,sans-serif]">
                      2. Trip Logistics &amp; Handover
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Choose your car category, pickup location, and rental
                      dates.
                    </p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5 text-sm">
                  <div className="sm:col-span-2">
                    <label htmlFor="vehicle" className="block mb-2 font-medium">
                      Selected Vehicle <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="vehicle"
                      name="vehicle"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                    >
                      <option value={car.slug}>{car.name}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pickup" className="block mb-2 font-medium">
                      Pickup Location <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="pickup"
                      name="pickup"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.pickup}
                      onChange={change}
                    >
                      <option value="">Select Pickup Location</option>
                      {fields.pickup &&
                        !["Office", "Airport", "Hotel"].includes(
                          fields.pickup,
                        ) && (
                          <option value={fields.pickup}>{fields.pickup}</option>
                        )}
                      <option value="Office">Main Office</option>
                      <option value="Airport">Airport</option>
                      <option value="Hotel">Hotel Delivery</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="returnLocation"
                      className="block mb-2 font-medium"
                    >
                      Return Location <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="returnLocation"
                      name="returnLocation"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.returnLocation}
                      onChange={change}
                    >
                      <option value="">Select Return Location</option>
                      <option value="Same">Same as Pickup</option>
                      <option value="Office">Main Office</option>
                      <option value="Airport">Airport</option>
                      <option value="Hotel">Hotel Pickup</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="pickupDate"
                      className="block mb-2 font-medium"
                    >
                      Pickup Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      id="pickupDate"
                      name="pickupDate"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.pickupDate}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pickupTime"
                      className="block mb-2 font-medium"
                    >
                      Pickup Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      id="pickupTime"
                      name="pickupTime"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.pickupTime}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="returnDate"
                      className="block mb-2 font-medium"
                    >
                      Return Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      id="returnDate"
                      name="returnDate"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.returnDate}
                      onChange={change}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="returnTime"
                      className="block mb-2 font-medium"
                    >
                      Return Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      id="returnTime"
                      name="returnTime"
                      required
                      className="w-full rounded bg-[#edf1fb] border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.returnTime}
                      onChange={change}
                    />
                  </div>
                </div>
                <p className="mt-5 rounded bg-[#edf1fb] p-3 flex items-center gap-2 text-xs text-slate-600">
                  <Clock
                    className="w-4 h-4 text-amber-700 shrink-0"
                    aria-hidden="true"
                  />{" "}
                  Choose pickup and return times that suit your trip.
                </p>
              </fieldset>

              <fieldset className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 md:p-7">
                <legend className="sr-only">
                  Protection Packages &amp; Extras
                </legend>
                <div className="flex items-start gap-3 mb-7">
                  <ShieldCheck
                    className="w-10 h-10 p-2 rounded bg-[#edf1fb] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xl font-semibold font-[Manrope,Arial,sans-serif]">
                      3. Protection Packages &amp; Extras
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Choose the services you want to add to your rental.
                    </p>
                  </div>
                </div>
                <h3 className="mb-3 text-sm font-semibold">
                  Protection Options
                </h3>
                <div className="space-y-3">
                  <label
                    htmlFor="premium"
                    className="flex items-start gap-3 rounded border border-slate-200 p-4 cursor-pointer transition-colors duration-300 hover:border-[#D9AE63] has-[:checked]:bg-[#edf1fb]"
                  >
                    <input
                      type="radio"
                      id="premium"
                      name="protection"
                      value="premium"
                      className="mt-1 accent-amber-700"
                      checked={fields.protection === "premium"}
                      onChange={change}
                    />
                    <span className="flex-1">
                      <span className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                        <span>Premium Protection</span>
                        <span>$45 / day</span>
                      </span>
                      <span className="block mt-2 text-xs leading-relaxed text-slate-500">
                        Includes additional coverage and roadside assistance.
                      </span>
                    </span>
                  </label>
                  <label
                    htmlFor="standard"
                    className="flex items-start gap-3 rounded border border-slate-200 p-4 cursor-pointer transition-colors duration-300 hover:border-[#D9AE63] has-[:checked]:bg-[#edf1fb]"
                  >
                    <input
                      type="radio"
                      id="standard"
                      name="protection"
                      value="standard"
                      className="mt-1 accent-amber-700"
                      checked={fields.protection === "standard"}
                      onChange={change}
                    />
                    <span className="flex-1">
                      <span className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                        <span>Standard Coverage</span>
                        <span>Included</span>
                      </span>
                      <span className="block mt-2 text-xs text-slate-500">
                        Basic protection is included with your rental.
                      </span>
                    </span>
                  </label>
                </div>
                <h3 className="mt-7 mb-4 text-sm font-semibold">
                  Additional Services
                </h3>
                <div className="space-y-5 text-sm">
                  <label
                    htmlFor="extraDriver"
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      id="extraDriver"
                      name="extraDriver"
                      className="w-4 h-4 accent-amber-700"
                      checked={fields.extraDriver}
                      onChange={change}
                    />
                    <span className="flex-1">Additional Driver</span>
                    <span className="font-medium">$25 / day</span>
                  </label>
                  <label
                    htmlFor="meetGreet"
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      id="meetGreet"
                      name="meetGreet"
                      className="w-4 h-4 accent-amber-700"
                      checked={fields.meetGreet}
                      onChange={change}
                    />
                    <span>Meet &amp; Greet Service</span>
                  </label>
                  <div>
                    <label
                      htmlFor="requests"
                      className="block mb-2 font-medium"
                    >
                      Special Requests:
                    </label>
                    <textarea
                      id="requests"
                      name="requests"
                      rows="4"
                      placeholder="Write your special requests here..."
                      className="w-full rounded bg-[#edf1fb] border border-transparent p-3 outline-none transition-colors duration-300 focus:border-[#D9AE63]"
                      value={fields.requests}
                      onChange={change}
                    ></textarea>
                  </div>
                </div>
              </fieldset>

              <fieldset className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 md:p-7">
                <legend className="sr-only">Booking Confirmation</legend>
                <h2 className="text-lg font-semibold mb-4">
                  Booking Confirmation
                </h2>
                <label
                  htmlFor="agreement"
                  className="flex items-start gap-3 text-xs text-slate-600 leading-relaxed"
                >
                  <input
                    type="checkbox"
                    id="agreement"
                    name="agreement"
                    required
                    className="mt-1 w-4 h-4 accent-amber-700 shrink-0"
                    checked={fields.agreement}
                    onChange={change}
                  />
                  <span>
                    I agree to the{" "}
                    <span className="text-amber-800 font-medium">
                      CityRide Rental Agreement
                    </span>{" "}
                    and understand that my booking request is subject to
                    confirmation.
                  </span>
                </label>
                <button
                  type="submit"
                  className="mt-5 w-full flex items-center justify-center gap-2 rounded bg-[#fbdca5] py-4 px-3 font-semibold shadow-sm transition-all duration-300 hover:bg-[#D9AE63] hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                >
                  <LockKeyhole className="w-4 h-4" aria-hidden="true" /> Confirm
                  Booking Request{" "}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="mt-5 text-center text-xs text-slate-500">
                  Secure Booking | Flexible Rental | Customer Support
                </p>
              </fieldset>
              <p role="alert">{message}</p>
            </form>
          </div>

          <aside>
            <RentalSummary
              car={car}
              quote={quote}
              pickup={pickup}
              dropoff={dropoff}
              location={fields.pickup}
              returnLocation={endLocation}
            />
          </aside>
        </div>
      </main>
      <BookingContact />
    </>
  );
}
