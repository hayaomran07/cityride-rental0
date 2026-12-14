
import FleetPhoto from "../components/FleetPhoto";
import { Link, useNavigate, useLocation } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
import { useState } from "react";

export default function Login() {
  const { login } = useDemoAccount();
  const navigate = useNavigate();
  const location = useLocation();

  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();

    if (busy) return;

    const fields = e.currentTarget.elements;

    setBusy(true);
    setMessage("");

    try {
      const ok = await login(
        fields.email.value,
        fields.password.value,
        fields.check.checked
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
        errors[error.code] || "Sign-in is unavailable. Please try again later."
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
      { replace: true }
    );
  }

  return (
    <>
      <Link
        to="/"
        className="absolute z-30 right-3 top-2 rounded bg-primary px-3 py-2 text-xs text-canvas shadow-sm transition-colors duration-150 hover:bg-primary/90"
      >
        CityRide Home
      </Link>

      <main className="bg-gray-50 p-1">

        <div className="min-h-screen border-2 border-white rounded-xl overflow-hidden flex flex-col lg:flex-row">

          {/* LEFT SECTION */}

          <section className="w-full lg:w-5/12 bg-white p-10 flex flex-col justify-between">

            {/* Header */}

            <header className="flex justify-between items-center">

              <h1 className="text-xl font-bold text-gray-700">
                CityRide <span className="text-yellow-800">•</span>
              </h1>

              <span className="bg-blue-50 text-xs p-1">
                CLIENT PORTAL
              </span>

            </header>

            {/* Login Form */}

            <section className="w-full max-w-md mx-auto my-10">

              <p className="text-xs text-yellow-800 mb-2">
                ─ VERIFIED ACCESS
              </p>

              <h2 className="text-3xl font-semibold mb-3">
                Welcome Back
              </h2>

              <p className="text-sm text-gray-600 mb-5">
                Sign in to access your bespoke fleet reservations,
                executive agreements, and concierge services.
              </p>

              <form onSubmit={submit}>

                {/* Email */}

                <label
                  htmlFor="em"
                  className="text-xs text-gray-600 font-bold"
                >
                  Corporate or Personal Email
                </label>

                <section className="flex items-center border-b border-gray-200 p-3 mb-4">

                  <span className="text-gray-500">@</span>

                  <input
                    className="min-w-0 flex-1"
                    autoComplete="username"
                    type="email"
                    placeholder=" name@company.com"
                    name="email"
                    id="em"
                    required
                  />

                </section>

                {/* Password */}

                <section className="flex justify-between">

                  <label
                    htmlFor="pass"
                    className="text-xs text-gray-600 font-bold"
                  >
                    Password
                  </label>

                  <span className="text-xs font-bold text-gray-600">
                    PASSKEY READY
                  </span>

                </section>

                <section className="flex items-center border-b border-gray-200 p-3 mb-4">

                  <input
                    className="min-w-0 flex-1"
                    autoComplete="current-password"
                    type="password"
                    placeholder="•••••••••••"
                    name="password"
                    id="pass"
                    required
                  />

                </section>

                {/* Remember Me */}

                <section className="flex items-center justify-between mb-6">

                  <section className="flex items-center gap-2">

                    <input
                      type="checkbox"
                      defaultChecked
                      id="check"
                      name="check"
                    />

                    <label
                      htmlFor="check"
                      className="text-xs text-gray-500"
                    >
                      Remember this device
                    </label>

                  </section>

                  {/* Forgot Password */}

                  <Link
                    to="/change-password"
                    className="text-xs text-yellow-700"
                  >
                    Forgot password?
                  </Link>

                </section>

                {/* Sign In */}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full bg-yellow-200 p-3 rounded text-sm font-semibold"
                >
                  {busy ? "Signing in…" : "Sign In →"}
                </button>

                <p role="status" className="mt-3 text-sm font-semibold">
                  {message}
                </p>

              </form>

              {/* Register */}

              <p className="text-xs text-gray-500 mt-7">

                Don't have an account?{" "}

                <Link
                  to="/register"
                  className="underline text-black font-semibold"
                >
                  Create an account / Register
                </Link>

              </p>

            </section>

            {/* Footer */}

            <footer>

              <section className="bg-blue-50 p-4 text-xs text-gray-600 mb-4">
                Protected by 256-bit biometrics & hardware
                token authorization.
              </section>

              <section className="flex justify-between text-xs font-semibold text-gray-500">

                <span>CITYRIDE FLEET SYSTEMS</span>

                <span>PROTOCOL V4.19</span>

              </section>

            </footer>

          </section>

          {/* RIGHT SECTION */}

          <section className="w-full lg:w-7/12 relative min-h-screen text-white">

            {/* Car Image */}

            <FleetPhoto
              slug="bmw-7-series"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Right Content */}

            <section className="relative z-10 p-8 h-full flex flex-col justify-between">

              {/* Top Section */}

              <section>

                <section className="flex justify-between items-center mb-6">

                  <span className="bg-gray-900 p-2 rounded-full text-xs">
                    ● EXECUTIVE FLAGSHIP SERVICE
                  </span>

                  <span className="text-xs">
                    GLOBAL CONCOURSE 2025
                  </span>

                </section>

                {/* Car Information */}

                <section className="bg-black bg-opacity-80 p-2 flex justify-between">

                  <section>

                    <p className="text-yellow-300 text-xs mb-2">
                      FLEET POWER
                    </p>

                    <h3 className="font-bold">
                      621 HP
                    </h3>

                    <p className="text-gray-400 text-xs">
                      Biturbo V12
                    </p>

                  </section>

                  <section>

                    <p className="text-yellow-300 text-xs mb-2">
                      ACOUSTIC SHIELD
                    </p>

                    <h3 className="font-bold">
                      Active NVH
                    </h3>

                    <p className="text-gray-400 text-xs">
                      30-Speaker 4D
                    </p>

                  </section>

                  <section>

                    <p className="text-yellow-300 text-xs mb-2">
                      CABIN CLASS
                    </p>

                    <h3 className="font-bold">
                      First Tier
                    </h3>

                    <p className="text-gray-400 text-xs">
                      Calfskin Suite
                    </p>

                  </section>

                </section>

              </section>

              {/* Bottom Section */}

              <section className="max-w-xl mt-20">

                <p className="text-yellow-200 text-xl mb-2">
                  ★★★★★
                </p>

                <h2 className="text-xl font-bold mb-3">
                  “The benchmark for high-touch luxury travel.”
                </h2>

                <p className="text-sm mb-6">
                  CityRide Executive Club — Priority airport
                  delivery and zero security deposits across
                  14 international metropolises.
                </p>

                {/* Client Information */}

                <section className="flex items-center">

                  <span className="bg-indigo-100 text-black p-3 rounded mr-3">
                    LH
                  </span>

                  <section>

                    <h4 className="text-sm font-bold">
                      Lord Harrison Vance
                    </h4>

                    <p className="text-xs text-gray-300">
                      Private Family Office & Diplomatic
                      Chauffeur Services
                    </p>

                  </section>

                </section>

              </section>

            </section>

          </section>

        </div>

      </main>
    </>
  );
}