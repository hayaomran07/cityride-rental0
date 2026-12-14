import { Link, useNavigate, useLocation } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
import useCars from "../hooks/useCars";
import { useState } from "react";

export default function Login() {
  const { login } = useDemoAccount();
  const { lastCarList } = useCars();
  const navigate = useNavigate();
  const location = useLocation();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const { email, password, check } = event.currentTarget.elements;
    setBusy(true);
    setMessage("");
    try {
      const ok = await login(
        email.value,
        password.value,
        check.checked
      );
      if (!ok) {
        setMessage("Incorrect email/password, Try again.");
        return;
      }
    } catch (error) {
      const errors = {
        "auth/invalid-credential": "Check the demo email and password.",
        "auth/wrong-password": "Check the demo email and password.",
        "auth/user-not-found": "Check the demo email and password.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/network-request-failed": "Check your connection and try again.",
      };
      setMessage(
        errors[error.code] || "Sign-in is unavailable. Please try again later.",
      );
      return;
    } finally {
      setBusy(false);
    }
    const dest = location.state?.from;
    navigate(
      typeof dest === "string" && /^\/(?!\/)/.test(dest)
        ? dest
        : "/my-bookings",
      { replace: true, state: lastCarList.current?.from === dest ? lastCarList.current : null },
    );
  }

  // عشان يبين التيلوند

  return (
    <main className="mx-auto max-w-[1440px] bg-canvas p-1">
        <div className="lg:min-h-[calc(100dvh-84px)] border-2 border-primary/10 rounded-xl overflow-hidden flex flex-col lg:flex-row">
            {/* LEFT SECTION */}
            <div className="w-full lg:w-5/12 bg-white p-5 sm:p-10 flex flex-col justify-between">
                {/* Header */}
                <div className="flex flex-wrap justify-between items-center gap-2">
                    <span className="bg-surface text-xs  p-1">
                         CLIENT PORTAL
                    </span>
                </div>
                {/* Login Form */}
                <div className="w-full max-w-md mx-auto my-10">
                    <p className="text-xs text-gold-ink mb-2 ">
                        ─ VERIFIED ACCESS
                    </p>
                    <h1 className="text-3xl font-bold mb-3">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-charcoal/80 mb-5">
                        Sign in to access your bespoke fleet reservations,
                        executive agreements, and concierge services.
                    </p>
                    <form onSubmit={submit}>
                        {/* Email */}
                        <label htmlFor="em" className="text-xs text-charcoal">
                            Corporate or Personal Email
                        </label>
                        <div className="flex items-center border-b border-primary/10 p-3 mb-4">
                            <span className=" text-slate">@</span>
                            <input
                                type="email"
                                placeholder=" name@company.com"
                                name="email" required autoComplete="email" className="min-w-0 flex-1"
                                id="em" />

                        </div>

                        {/* Password */}
                        <div className="flex justify-between">
                            <label htmlFor="pass" className="text-xs text-charcoal">
                                Password
                            </label>

                            <span className="text-xs font-bold text-charcoal/80">
                                PASSKEY READY
                            </span>
                        </div>
                        <div className="flex items-center border-b border-primary/10 p-3 mb-4">
                            <input
                                type="password"
                                placeholder="•••••••••••"
                                name="password" required autoComplete="current-password" className="min-w-0 flex-1"
                                id="pass"
                             />
                        </div>

                        {/* Remember Me */}
             <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked id="check" name="check" />

            <label htmlFor="check" className="text-xs text-slate">
                Remember this device
            </label>
        </div>

        <Link to="/forgot-password"
           className="text-xs text-gold-ink">
            Forgot password?
        </Link>

    </div>
                        {/* Sign In */}
                        <button
                            type="submit" disabled={busy}
                            className="w-full bg-gold p-3 rounded text-sm font-semibold">
                            {busy ? "Signing in…" : "Sign In →"}
                        </button>

                        <p role="status" className="mt-3 text-sm font-semibold">{message}</p>
                    </form>
                    {/* Register */}
                    <p className="text-xs text-slate mt-7">
                        Don't have an account?

                        <Link to="/register" state={location.state} className=" underline text-primary font-semibold">
                            Create an account / Register
                        </Link>
                    </p>
                </div>
                {/* Footer */}
                <div>

                    <div className="bg-surface p-4 text-xs text-charcoal/80 mb-4">

                        Use the shared CityRide demo account to sign in.

                    </div>
                    <div className="flex justify-between text-xs font-semibold text-slate">
                        <span>CITYRIDE FLEET SYSTEMS</span>
                        <span>PROTOCOL V4.19</span>
                    </div>
                </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="w-full lg:w-7/12 relative text-white">

                {/* Car Image */}
                <img
                    src="/loginimg.jpg"
                    className="absolute w-full h-full object-cover"
                    alt="Luxury Car"
                 />


                {/* Right Content */}
                <div className="relative z-10 p-5 sm:p-8 h-full flex flex-col justify-between">


                    {/* Top Section */}
                    <div>

                        <div className="flex flex-wrap justify-between items-center gap-2 mb-6">

                            <span className="bg-primary p-2 rounded-full text-xs">
                                ● EXECUTIVE FLAGSHIP SERVICE
                            </span>

                            <span className="text-xs">
                                GLOBAL CONCOURSE 2025
                            </span>

                        </div>


                        {/* Car Information */}
                        <div className="bg-primary/80 p-2 flex justify-between gap-2">

                            <div>

                                <p className="text-gold text-xs mb-2">
                                    FLEET POWER
                                </p>

                                <h3 className="font-bold">
                                    621 HP
                                </h3>

                                <p className="text-canvas/75 text-xs">
                                    Biturbo V12
                                </p>

                            </div>


                            <div>

                                <p className="text-gold text-xs mb-2">
                                    ACOUSTIC SHIELD
                                </p>

                                <h3 className="font-bold">
                                    Active NVH
                                </h3>

                                <p className="text-canvas/75 text-xs">
                                    30-Speaker 4D
                                </p>

                            </div>


                            <div>

                                <p className="text-gold text-xs mb-2">
                                    CABIN CLASS
                                </p>

                                <h3 className="font-bold">
                                    First Tier
                                </h3>

                                <p className="text-canvas/75 text-xs">
                                    Calfskin Suite
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* Bottom Section */}
                    <div className="max-w-xl mt-20">

                        <p className="text-gold text-xl mb-2">
                            ★★★★★
                        </p>


                        <h2 className="text-xl font-bold mb-3">

                            “The benchmark for high-touch luxury travel.”

                        </h2>


                        <p className="text-sm  mb-6">

                            CityRide Executive Club — Priority airport
                            delivery and zero security deposits across
                            14 international metropolises.

                        </p>


                        {/* Client Information */}
                        <div className="flex items-center">

                            <div className="bg-surface-strong text-primary p-3 rounded mr-3">
                                LH
                            </div>

                            <div>

                                <h4 className="text-sm font-bold">
                                    Lord Harrison Vance
                                </h4>

                                <p className="text-xs text-canvas/75">
                                    Private Family Office & Diplomatic
                                    Chauffeur Services
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    </main>
  );
}
