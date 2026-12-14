import { useState } from "react";
import { Link } from "react-router";

export default function ForgotPassword() {
  // Forgot Password JavaScript
  const [message, setMessage] = useState("");

  // Show a message without sending an email
  function submitEmail(event) {
    event.preventDefault();
    event.target.reset();
    setMessage("Demo only. No email was sent.");
  }

  return (
    <div className="bg-primary min-h-screen flex flex-col">

      {/* Part 1: CityRide Header */}
      <header className="text-center py-5 border-b border-charcoal">
        <Link to="/" className="text-white text-2xl font-bold font-heading tracking-wider">
          City<span className="text-gold">Ride</span>
        </Link>
      </header>

      {/* Show the photo and form side by side on wide screens */}
      <main className="relative flex flex-col landscape:flex-row flex-1 items-center">

        {/* Part 2: Vehicle Photo */}
        <div className="relative w-full aspect-square sm:aspect-video landscape:absolute landscape:right-0 landscape:w-3/4 landscape:h-full">
          <img src="/forgot-password.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t landscape:bg-gradient-to-r from-primary via-transparent"></div>
        </div>

        {/* Part 3: Forgot Password Form */}
        <section className="relative w-full landscape:w-2/5 p-4 sm:p-6 lg:p-10">
          <form onSubmit={submitEmail} autoComplete="off" className="bg-white rounded-xl p-6 lg:p-8 max-w-sm mx-auto shadow-xl">

            <h1 className="text-2xl lg:text-3xl font-bold font-heading mb-6">Forgot password?</h1>

            {/* Email */}
            <label htmlFor="email" className="text-sm font-semibold">Email</label>

            <input type="email" id="email" placeholder="name@example.com" required
              onChange={() => setMessage("")}
              className="bg-canvas w-full p-3 mt-2 text-sm border border-primary/10 rounded" />

            <button type="submit" className="bg-gold w-full p-3 mt-5 text-sm font-semibold rounded hover:bg-gold-hover">
              Submit
            </button>

            {message && <p role="status" className="text-sm text-slate text-center mt-4">{message}</p>}

          </form>
        </section>

      </main>
    </div>
  );
}
