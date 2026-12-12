import FleetPhoto from "../components/FleetPhoto";
import { Link, useNavigate, useLocation } from "react-router";
import useDemoAccount from "../hooks/useDemoAccount";
import { useState } from "react";
export default function Login() {
  const { login } = useDemoAccount();
  const navigate = useNavigate(),
    location = useLocation();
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
        fields.check.checked,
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
      { replace: true },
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
      <div className="min-h-screen border-2 border-white rounded-xl overflow-hidden flex flex-col lg:flex-row">
        <div className="w-full lg:w-5/12 bg-white p-5 sm:p-10 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-700">
              CityRide <span className="text-yellow-800">•</span>
            </h1>
            <span className="bg-[#EFF4FF] text-xs p-1">CLIENT PORTAL</span>
          </div>

          <div className="w-full max-w-md mx-auto my-10">
            <p className="text-xs text-yellow-800 mb-2">─ VERIFIED ACCESS</p>
            <h2 className="text-3xl font-semibold mb-3">Welcome Back</h2>
            <p className="text-sm text-gray-600 mb-5">
              Sign in to access your bespoke fleet reservations, executive
              agreements, and concierge services.
            </p>
            <form onSubmit={submit}>
              <label htmlFor="em" className="text-xs text-gray-600">
                Corporate or Personal Email
              </label>
              <div className="flex items-center border-b border-gray-200 p-3 mb-4">
                <span className="text-gray-500">@</span>
                <input
                  className="min-w-0 flex-1"
                  autoComplete="username"
                  type="email"
                  placeholder="name@company.com"
                  name="email"
                  id="em"
                  required
                />
              </div>

              <div className="flex justify-between">
                <label htmlFor="pass" className="text-xs text-gray-600">
                  Password
                </label>
                <span className="text-xs font-bold text-gray-600"></span>
              </div>
              <div className="flex items-center border-b border-gray-200 p-3 mb-4">
                <input
                  className="min-w-0 flex-1"
                  autoComplete="current-password"
                  type="password"
                  placeholder="•••••••••••"
                  name="password"
                  id="pass"
                  required
                />
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked id="check" />
                  <label htmlFor="check" className="text-xs text-gray-500">
                    Remember this device
                  </label>
                </div>
                <button
                  type="button"
                  className="underline text-sm"
                  onClick={() =>
                    setMessage(
                      "For the demo login, use the credentials shown below.",
                    )
                  }
                >
                  Login help
                </button>
              </div>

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

            <p className="text-xs text-gray-500 mt-7">
              Don't have an account?
              <Link
                to="/register"
                className="underline text-black font-semibold"
              >
                Create an account / Register
              </Link>
            </p>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-gray-500">
              <span>CITYRIDE FLEET SYSTEMS</span>
              <span>PROTOCOL V4.19</span>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-7/12 relative min-h-[26rem] lg:min-h-screen text-white">
          <FleetPhoto
            slug="bmw-7-series"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-primary/20"
          />
          <div className="relative z-10 p-8 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="bg-gray-900 p-2 rounded-full text-xs">
                  ● EXECUTIVE FLAGSHIP SERVICE
                </span>
                <span className="text-xs">CITYRIDE CONCIERGE</span>
              </div>

              <div className="rounded bg-primary/80 p-3 flex justify-between">
                <div>
                  <p className="text-gold text-xs mb-2">FLEET POWER</p>
                  <h3 className="font-bold">CityRide</h3>
                  <p className="text-gray-400 text-xs">Fleet selection</p>
                </div>
                <div>
                  <p className="text-gold text-xs mb-2">CONCIERGE</p>
                  <h3 className="font-bold">24/7</h3>
                  <p className="text-gray-400 text-xs">Client support</p>
                </div>
                <div>
                  <p className="text-gold text-xs mb-2">RESERVATIONS</p>
                  <h3 className="font-bold">Online</h3>
                  <p className="text-gray-400 text-xs">Trip planning</p>
                </div>
              </div>
            </div>

            <div className="max-w-xl mt-20">
              <p className="text-gold text-xl mb-2">★★★★★</p>
              <h2 className="text-xl font-bold mb-3">
                “The benchmark for high-touch luxury travel.”
              </h2>
              <p className="text-sm mb-6">
                CityRide Executive Club — Priority airport delivery and
                concierge support.
              </p>

              <div className="flex items-center">
                <div className="bg-indigo-100 text-black p-3 rounded mr-3">
                  LH
                </div>
                <div>
                  <h4 className="text-sm font-bold">Lord Harrison Vance</h4>
                  <p className="text-xs text-gray-300">
                    Private Family Office &amp; Diplomatic Chauffeur Services
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
