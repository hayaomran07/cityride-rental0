import { useEffect } from "react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Terms from "./pages/Terms";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import BookingConfirmation from "./pages/BookingConfirmation";
import Favorites from "./pages/Favorites";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Register from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import PopularQuestions from "./pages/PopularQuestions";
import { DemoAccountProvider, RequireAccount } from "./hooks/useDemoAccount";

import Contact from "./pages/Contact";
import Reviews from "./pages/Reviews";
export default function App() {
  const { pathname, hash } = useLocation();
  const page = pathname.toLowerCase().replace(/\/+$/, "");
  const hideFooter = ["/login", "/forgot-password", "/register", "/favorites", "/my-bookings", "/change-password"]
    .includes(page);
  useEffect(() => {
    if (hash)
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <DemoAccountProvider>
      {/* Header */}
      {page !== "/forgot-password" && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:slug" element={<CarDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/register" element={<Register />} />
        <Route path="/popular-questions" element={<PopularQuestions />} />
        <Route path="/booking" element={<Navigate to="/cars" replace />} />
        <Route
          path="/booking/:slug"
          element={
            <RequireAccount>
              <Booking />
            </RequireAccount>
          }
        />
        <Route
          path="/booking-confirmation/:id"
          element={
            <RequireAccount>
              <BookingConfirmation />
            </RequireAccount>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <RequireAccount>
              <MyBookings />
            </RequireAccount>
          }
        />
        <Route
          path="/favorites"
          element={
            <RequireAccount>
              <Favorites />
            </RequireAccount>
          }
        />
        <Route
          path="/change-password"
          element={
            <RequireAccount>
              <ChangePassword />
            </RequireAccount>
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reviews" element={<Reviews />} />
        {/* Unavailable pages */}
        <Route
          path="*"
          element={
            <main className="p-8">
              <h1>Page not found</h1>
              <Link to="/">Back to Home</Link>
            </main>
          }
        />
      </Routes>
      {/* Footer */}
      {!hideFooter && <Footer />}
    </DemoAccountProvider>
  );
}
