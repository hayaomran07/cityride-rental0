import { Link, useLocation } from "react-router";
import { demoEmail, passwordRules } from "../hooks/useDemoAccount";
import { useState } from "react";

export default function Register() {
  const location = useLocation();
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const email = form.elements.email.value.trim();
    const phone = form.elements.phone.value;
    const password = form.elements.password.value;
    const confirmPassword = form.elements.confirmPassword.value;

    if (email.toLowerCase() === demoEmail) {
      return setMessage("That email belongs to the demo account.");
    }
    if (!passwordRules(password).every(Boolean)) {
      return setMessage("Use at least eight characters, an uppercase letter, a number and a symbol.");
    }
    if (password !== confirmPassword) {
      return setMessage("Passwords do not match.");
    }
    if (!/^\d{7,12}$/.test(phone.replace(/[\s()-]/g, ""))) {
      return setMessage("Enter a valid phone number.");
    }

    form.reset();
    setMessage("Validation passed. This demo does not create an account.");
  }

  return (
    <main className="w-full min-h-screen">

        <section className="w-full max-w-[1440px] min-h-screen mx-auto grid grid-cols-1 lg:grid-cols-12 bg-white shadow-2xl">

            {/* Left Side*/}
            <section className="lg:col-span-5 flex flex-col justify-between w-full max-w-xl mx-auto p-5 sm:p-8 xl:p-12 bg-white">
                <div className="flex items-center mb-8">
                    <p className="text-xs font-bold  text-gold-ink bg-surface px-3 py-2 rounded">
                        TERMINAL 07
                    </p>

                </div>

                <section id="welcome" className="mb-7">

                    <h1 className="text-3xl font-bold text-primary mb-3">
                        Create Your Account
                    </h1>

                    <p className="text-sm  text-charcoal">
                        Join CityRide to unlock exclusive fleet access,
                        <br />streamlined reservations, and dedicated chauffeur
                        <br />concierge.
                    </p>

                </section>

                <form className="space-y-4" onSubmit={submit}>

                    <section className="grid sm:grid-cols-2 gap-4">
                        <section id="first">

                            <label htmlFor="firstName" className="block text-sm font-semibold text-primary mb-2">
                                First Name
                            </label>

                            <input type="text" id="firstName" name="firstName"
                                placeholder="Haya" required
                                className="w-full h-12 px-4 rounded bg-surface text-sm focus:ring-1 focus:ring-gold-ink" />

                        </section>

                        <section id="last">

                            <label htmlFor="lastName" className="block text-sm font-semibold text-primary mb-2">
                                Last Name
                            </label>

                            <input type="text" id="lastName" name="lastName"
                                placeholder="Vance" required
                                className="w-full h-12 px-4 rounded bg-surface text-sm  focus:ring-gold-ink" />

                        </section>

                    </section>

                    <section id="email-section">

                        <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                            Corporate or Personal Email
                        </label>

                        <input type="email" id="email" name="email"
                            placeholder="vancej07@gmail.com" required
                            className="w-full h-12 px-4 rounded bg-surface text-sm focus:ring-gold-ink" />

                    </section>

                    <section id="phone-section">

                        <label htmlFor="countryCode" className="block text-sm font-semibold text-primary mb-2">
                            Mobile Phone Number
                        </label>

                        <section className="flex flex-col min-[400px]:flex-row gap-2">

                            <select id="countryCode" name="countryCode"
                                className="w-full min-[400px]:w-40 shrink-0 h-12 px-3 rounded bg-surface text-sm">

                                <option value="+970">Palestine +970</option>
                                <option value="+972">Israel +972</option>

                            </select>

                            <input type="tel" id="phone" name="phone" aria-label="Mobile Phone Number"
                                placeholder="5 ********" required
                                className="w-full h-12 px-4 rounded bg-surface text-sm focus:ring-gold-ink" />

                        </section>

                    </section>

                    <section id="password-section">

                        <label htmlFor="password" className="block text-sm font-semibold text-primary mb-2">
                            Password
                        </label>

                        <input type="password" id="password" name="password"
                            placeholder="Enter your password"
                            minLength="8" required
                            className="w-full h-12 px-4 rounded bg-surface text-sm focus:ring-gold-ink" />

                        <p className="text-xs text-charcoal mt-2">
                            Min. 8 characters,numerical cipher & luxury punctuation mark
                        </p>

                    </section>

                    <section id="confirm-section">

                        <label htmlFor="confirm" className="block text-sm font-semibold text-primary mb-2">
                            Confirm Password
                        </label>

                        <input type="password" id="confirm" name="confirmPassword"
                            placeholder="Confirm your password"
                            minLength="8" required
                            className="w-full h-12 px-4 rounded bg-surface text-sm focus:ring-gold-ink" />

                    </section>

                    <section id="agree">


                            <input type="checkbox" id="terms" name="terms" aria-label="I agree to the CityRide terms" required
                                className="mt-1" />

                            <span className="text-xs text-charcoal ">
                                I agree to the CityRide Master Terms of Service, Privacy
                                <br />Policy, and Driver Qualification Standards (Age 25+).
                            </span>


                    </section>

                    <section id="Receive">

                        <label className="flex items-start gap-3">

                            <input type="checkbox" name="Receive"
                                className="mt-1" />

                            <span className="text-xs text-charcoal ">
                                Receive curated invitations to new exotic fleet arrivals and
                                <br />private track events.
                            </span>

                        </label>

                    </section>

                    <section id="create-account">

                        <button type="submit"
                            className="w-full h-12 rounded bg-gold text-primary font-semibold hover:bg-gold-hover ">
                            Create Account →

                        </button>

                    </section>

                    <p role="status" className="mt-3 text-sm">{message}</p>
                </form>

                <section id="signin" className="mt-7 pt-5">

                    <p className="text-sm text-charcoal">
                        Already have a CityRide account?
                        <Link to="/login" state={location.state}
                            className="font-semibold text-primary underline hover:text-gold-ink">
                            Sign In
                        </Link>
                    </p>

                </section>

            </section>


            {/* Right Side: Car Image */}

            <section className="lg:col-span-7 relative min-h-[650px] lg:min-h-screen flex flex-col justify-between p-5 sm:p-10 bg-primary">

                <img
                    src="/regpage.jpg"
                    alt="Car"
                    className="absolute inset-0 w-full h-full object-cover object-center" />


                {/* Top Car Information */}

                <section className="relative z-10 flex items-center justify-between">

                    <section id="ASTON" className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary/70">

                        <p className="text-xs font-bold text-white">
                            ASTON MARTIN DB7 - PACIFIC TRIM
                        </p>

                    </section>

                </section>


                {/* Center Text */}

                <section className="relative z-10 my-auto py-12 max-w-lg">

                    <section id="information">

                        <p className="inline-block px-3 py-2 bg-gold-ink text-white text-xs  rounded mb-5">
                            CITYRIDE SANCTUARY
                        </p>

                        <h2 className=" text-4xl font-bold text-white">
                            “Your Journey.<br />
                            Your Rules.”
                        </h2>

                        <p className="text-sm  text-canvas/75 mt-5 ">
                            Engineered autonomy meets white-glove logistics. Take
                            possession of flawless machinery anywhere along the
                            western seaboard.
                        </p>

                    </section>

                </section>
                {/* Bottom Cards */}

                <section className="relative z-10 grid gap-3">

                    <section id="Guaranteed"
                        className="p-4 rounded bg-primary/80 border border-white/10 ">

                        <h3 className="text-sm font-bold text-white">
                            Guaranteed Chassis
                        </h3>

                        <p className="text-xs text-canvas/75 mt-2 leading-5">
                            Exact VIN matching down
                            <br />to interior bespoke stitch.
                        </p>

                    </section>

                    <section id="Terminal"
                        className="p-4 rounded bg-primary/80 border border-white/10 ">

                        <h3 className="text-sm font-bold text-white">
                            Terminal Handover
                        </h3>

                        <p className="text-xs text-canvas/75 mt-2 ">
                            Tarmac-side or FBO
                            <br />keyless transfer upon
                            <br />landing.
                        </p>

                    </section>

                    <section id="concierge"
                        className="p-4 rounded bg-primary/80 border border-white/10 ">

                        <h3 className="text-sm font-bold text-white">
                            24/7 Concierge
                        </h3>

                        <p className="text-xs text-canvas/75 mt-2">
                            Discreet private line to our
                            <br />fleet operational desk.
                        </p>

                    </section>

                </section>

            </section>

        </section>

    </main>
  );
}
