import { ArrowRight, UserRound, Info, MapPin, Clock, ShieldCheck, LockKeyhole } from "lucide-react";
import BookingContact from "./BookingContact";
import RentalSummary from "./RentalSummary";

export default function BookingForm({
  car,
  quote,
  pickup,
  dropoff,
  endLocation,
  fields,
  message,
  updateSummary,
  submit,
}) {

  return (
    <>
        <section id="Home" className="bg-primary text-white">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 md:py-16">
                <p className="text-xs font-semibold tracking-widest text-gold">Welcome to CityRide</p>
                <h1 className="mt-3 text-4xl md:text-5xl font-bold font-[Manrope,Arial,sans-serif] tracking-tight">Reserve Your Car</h1>
                <p className="mt-4 max-w-xl text-canvas/75 leading-relaxed">
                    Complete your rental details below.
                    Choose your preferred vehicle, pickup location,
                    rental dates, and additional services.
                </p>
                <p className="mt-2 text-sm text-canvas/75">Enjoy a comfortable and easy rental experience with CityRide.</p>
                <a href="#Booking" className="mt-6 inline-flex items-center gap-2 rounded bg-gold px-5 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:bg-gold-hover hover:-translate-y-0.5 hover:shadow-md active:scale-95">
                    Book Your Car Now <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </section>

        {/* Booking */}
        <main id="Booking" className="scroll-mt-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-10">
            <h1 className="text-3xl font-bold font-[Manrope,Arial,sans-serif]">Car Reservation</h1>
            <p className="mt-2 mb-7 text-sm text-slate">Please complete the following information to request a car.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-2 space-y-5">

                    {/* Reservation Steps */}

                    <section className="bg-white border border-primary/10 rounded-lg p-5">
                        <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate">Reservation Steps</h3>
                        <ol className="grid sm:grid-cols-3 gap-4 text-sm">
                            <li className="flex items-center gap-2 font-semibold"><span className="bg-primary text-white rounded-full w-7 h-7 flex items-center justify-center shrink-0">1</span> Driver Information</li>
                            <li className="flex items-center gap-2"><span className="bg-surface text-charcoal/80 rounded-full w-7 h-7 flex items-center justify-center shrink-0">2</span> Trip Details</li>
                            <li className="flex items-center gap-2"><span className="bg-surface text-charcoal/80 rounded-full w-7 h-7 flex items-center justify-center shrink-0">3</span> Protection &amp; Confirmation</li>
                        </ol>
                    </section>

                    {/* Booking Form */}
                    <form id="bookingForm" onSubmit={submit} className="space-y-5">

                        {/* Driver Information */}
                        <fieldset className="min-w-0 bg-white border border-primary/10 rounded-lg p-5 md:p-7">
                            <legend className="sr-only">Primary Driver Information</legend>
                            <div className="flex items-start gap-3 mb-7">
                                <UserRound className="w-10 h-10 p-2 rounded bg-surface shrink-0" />
                                <div>
                                    <h2 className="text-xl font-semibold font-[Manrope,Arial,sans-serif]">1. Primary Driver Information</h2>
                                    <p className="mt-1 text-xs text-slate">Enter the details of the person renting the car.</p>
                                </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-5 text-sm">
                                <div>
                                    <label htmlFor="firstName" className="block mb-2 font-medium">First Name <span className="text-red-500">*</span></label>
                                    <input type="text" id="firstName" name="firstName" value={fields.firstName} onChange={updateSummary} placeholder="First Name" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block mb-2 font-medium">Last Name <span className="text-red-500">*</span></label>
                                    <input type="text" id="lastName" name="lastName" value={fields.lastName} onChange={updateSummary} placeholder="Last Name" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block mb-2 font-medium">Email Address <span className="text-red-500">*</span></label>
                                    <input type="email" id="email" name="email" value={fields.email} onChange={updateSummary} placeholder="example@email.com" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block mb-2 font-medium">Phone Number <span className="text-red-500">*</span></label>
                                    <input type="tel" id="phone" name="phone" value={fields.phone} onChange={updateSummary} placeholder="+970 59 000 0000" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="license" className="block mb-2 font-medium">Driver's License ID <span className="text-red-500">*</span></label>
                                    <input type="text" id="license" name="license" value={fields.license} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="city" className="block mb-2 font-medium">City <span className="text-red-500">*</span></label>
                                    <select id="city" name="city" value={fields.city} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold">
                                        <option value="">Select City</option>
                                        <option value="Nablus">Nablus</option>
                                        <option value="Ramallah">Ramallah</option>
                                        <option value="Jenin">Jenin</option>
                                        <option value="Hebron">Hebron</option>
                                    </select>
                                </div>
                                <div className="sm:col-span-2">
                                    <label htmlFor="birthDate" className="block mb-2 font-medium">Date of Birth <span className="text-red-500">*</span></label>
                                    <input type="date" id="birthDate" name="birthDate" value={fields.birthDate} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                            </div>
                            <p className="mt-5 flex items-start gap-2 text-xs text-slate"><Info className="w-4 h-4 text-gold-ink shrink-0" /> Please bring your driving license and identification when collecting the car.</p>
                        </fieldset>

                        {/* Trip Details */}
                        <fieldset className="min-w-0 bg-white border border-primary/10 rounded-lg p-5 md:p-7">
                            <legend className="sr-only">Trip Logistics &amp; Handover</legend>
                            <div className="flex items-start gap-3 mb-7">
                                <MapPin className="w-10 h-10 p-2 rounded bg-surface shrink-0" />
                                <div>
                                    <h2 className="text-xl font-semibold font-[Manrope,Arial,sans-serif]">2. Trip Logistics &amp; Handover</h2>
                                    <p className="mt-1 text-xs text-slate">Choose your car category, pickup location, and rental dates.</p>
                                </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-5 text-sm">
                                <div className="sm:col-span-2">
                                    <label htmlFor="vehicle" className="block mb-2 font-medium">Selected Vehicle <span className="text-red-500">*</span></label>
                                    <select id="vehicle" name="vehicle" required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold">
                                    <option value={car.slug}>{car.name}</option>
                                </select>
                                </div>
                                <div>
                                    <label htmlFor="pickup" className="block mb-2 font-medium">Pickup Location <span className="text-red-500">*</span></label>
                                    <select id="pickup" name="pickup" value={fields.pickup} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold">
                                        {fields.pickup && !["Office", "Airport", "Hotel"].includes(fields.pickup) && <option value={fields.pickup}>{fields.pickup}</option>}
                                    <option value="">Select Pickup Location</option>
                                        <option value="Office">Main Office</option>
                                        <option value="Airport">Airport</option>
                                        <option value="Hotel">Hotel Delivery</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="returnLocation" className="block mb-2 font-medium">Return Location <span className="text-red-500">*</span></label>
                                    <select id="returnLocation" name="returnLocation" value={fields.returnLocation} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold">
                                        <option value="">Select Return Location</option>
                                        <option value="Same">Same as Pickup</option>
                                        <option value="Office">Main Office</option>
                                        <option value="Airport">Airport</option>
                                        <option value="Hotel">Hotel Pickup</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="pickupDate" className="block mb-2 font-medium">Pickup Date <span className="text-red-500">*</span></label>
                                    <input type="date" id="pickupDate" name="pickupDate" value={fields.pickupDate} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="pickupTime" className="block mb-2 font-medium">Pickup Time <span className="text-red-500">*</span></label>
                                    <input type="time" id="pickupTime" name="pickupTime" value={fields.pickupTime} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="returnDate" className="block mb-2 font-medium">Return Date <span className="text-red-500">*</span></label>
                                    <input type="date" id="returnDate" name="returnDate" value={fields.returnDate} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                                <div>
                                    <label htmlFor="returnTime" className="block mb-2 font-medium">Return Time <span className="text-red-500">*</span></label>
                                    <input type="time" id="returnTime" name="returnTime" value={fields.returnTime} onChange={updateSummary} required className="w-full rounded bg-surface border border-transparent px-3 py-3 outline-none transition-colors duration-300 focus:border-gold" />
                                </div>
                            </div>
                            <p className="mt-5 rounded bg-surface p-3 flex items-center gap-2 text-xs text-charcoal/80"><Clock className="w-4 h-4 text-gold-ink shrink-0" /> Choose pickup and return times that suit your trip.</p>
                            <p id="dateMessage" className="mt-2 text-sm text-red-600" role="status"></p>
                        </fieldset>

                        {/* Protection and Extras */}
                        <fieldset className="min-w-0 bg-white border border-primary/10 rounded-lg p-5 md:p-7">
                            <legend className="sr-only">Protection Packages &amp; Extras</legend>
                            <div className="flex items-start gap-3 mb-7">
                                <ShieldCheck className="w-10 h-10 p-2 rounded bg-surface shrink-0" />
                                <div>
                                    <h2 className="text-xl font-semibold font-[Manrope,Arial,sans-serif]">3. Protection Packages &amp; Extras</h2>
                                    <p className="mt-1 text-xs text-slate">Choose the services you want to add to your rental.</p>
                                </div>
                            </div>
                            <h3 className="mb-3 text-sm font-semibold">Protection Options</h3>
                            <div className="space-y-3">
                                <label htmlFor="premium" className="flex items-start gap-3 rounded border border-primary/10 p-4 cursor-pointer transition-colors duration-300 hover:border-gold has-[:checked]:bg-surface">
                                    <input type="radio" id="premium" name="protection" checked={fields.protection === "premium"} onChange={updateSummary} value="premium" className="mt-1 accent-gold-ink" />
                                    <span className="flex-1">
                                        <span className="flex flex-wrap justify-between gap-2 text-sm font-semibold"><span>Premium Protection</span><span>$45 / day</span></span>
                                        <span className="block mt-2 text-xs leading-relaxed text-slate">Includes additional coverage and roadside assistance.</span>
                                    </span>
                                </label>
                                <label htmlFor="standard" className="flex items-start gap-3 rounded border border-primary/10 p-4 cursor-pointer transition-colors duration-300 hover:border-gold has-[:checked]:bg-surface">
                                    <input type="radio" id="standard" name="protection" checked={fields.protection === "standard"} onChange={updateSummary} value="standard" className="mt-1 accent-gold-ink" />
                                    <span className="flex-1">
                                        <span className="flex flex-wrap justify-between gap-2 text-sm font-semibold"><span>Standard Coverage</span><span>Included</span></span>
                                        <span className="block mt-2 text-xs text-slate">Basic protection is included with your rental.</span>
                                    </span>
                                </label>
                            </div>
                            <h3 className="mt-7 mb-4 text-sm font-semibold">Additional Services</h3>
                            <div className="space-y-5 text-sm">
                                <label htmlFor="extraDriver" className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" id="extraDriver" name="extraDriver" checked={fields.extraDriver} onChange={updateSummary} className="w-4 h-4 accent-gold-ink" />
                                    <span className="flex-1">Additional Driver</span><span className="font-medium">$25 / day</span>
                                </label>
                                <label htmlFor="meetGreet" className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" id="meetGreet" name="meetGreet" checked={fields.meetGreet} onChange={updateSummary} className="w-4 h-4 accent-gold-ink" />
                                    <span>Meet &amp; Greet Service</span>
                                </label>
                                <div>
                                    <label htmlFor="requests" className="block mb-2 font-medium">Special Requests:</label>
                                    <textarea id="requests" name="requests" value={fields.requests} onChange={updateSummary} rows="4" placeholder="Write your special requests here..." className="w-full rounded bg-surface border border-transparent p-3 outline-none transition-colors duration-300 focus:border-gold"></textarea>
                                </div>
                            </div>
                        </fieldset>

                        {/* Booking Confirmation */}
                        <fieldset className="min-w-0 bg-white border border-primary/10 rounded-lg p-5 md:p-7">
                            <legend className="sr-only">Booking Confirmation</legend>
                            <h2 className="text-lg font-semibold mb-4">Booking Confirmation</h2>
                            <label htmlFor="agreement" className="flex items-start gap-3 text-xs text-charcoal/80 leading-relaxed">
                                <input type="checkbox" id="agreement" name="agreement" checked={fields.agreement} onChange={updateSummary} required className="mt-1 w-4 h-4 accent-gold-ink shrink-0" />
                                <span>I agree to the <span className="text-gold-ink font-medium">CityRide Rental Agreement</span> and understand that my booking request is subject to confirmation.</span>
                            </label>
                            <button type="submit" className="mt-5 w-full flex items-center justify-center gap-2 rounded bg-gold py-4 px-3 font-semibold shadow-sm transition-all duration-300 hover:bg-gold-hover hover:-translate-y-0.5 hover:shadow-md active:scale-95">
                                <LockKeyhole className="w-4 h-4" /> Confirm Booking Request <ArrowRight className="w-4 h-4" />
                            </button>
                            <p id="bookingMessage" className="mt-4 text-sm text-red-800" role="alert">{message}</p>
                            <p className="mt-5 text-center text-xs text-slate">Secure Booking | Flexible Rental | Customer Support</p>
                        </fieldset>
                    </form>
                </div>

                {/* Reservation Summary */}
                <RentalSummary car={car} quote={quote} pickup={pickup} dropoff={dropoff} location={fields.pickup} returnLocation={endLocation} />
            </div>
        </main>

        {/* About and Contact */}
        <BookingContact />
        {/* Footer */}
    </>
  );
}
