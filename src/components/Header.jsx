import useDemoAccount from "../hooks/useDemoAccount";
import { useRef } from "react";
import { User } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
function Header() {
  const { signedIn, logout } = useDemoAccount();
  const menuRef = useRef(null);
  const { pathname, search, hash, state } = useLocation();
  const loginState = /^\/(login|register)\/*$/i.test(pathname)
    ? state
    : { from: pathname + search + hash };

  async function handleLogout() {
    try {
      await logout();
      menuRef.current?.close();
    } catch {
      window.alert("Sign-out failed. Please try again.");
    }
  }

  function handleMenuClick(event) {
    const dialog = event.currentTarget;

    if (event.target.closest("a")) {
      dialog.close();
      return;
    }

    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom;

    if (clickedOutside) dialog.close();
  }
  return (
    <>
      {/* the top navigation bar */}
      <header className="sticky top-0 z-50 h-[72px] bg-primary border-b border-charcoal">
        <nav className="mx-auto max-w-[1440px] flex h-full items-center justify-between px-4 sm:px-6 lg:px-12">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => menuRef.current.showModal()}
              aria-label="Open menu"
              id="open-mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded text-white lg:hidden"
            >
              ☰
            </button>
            {/* CityRide Logo */}
            <NavLink
              to="/"
              end
              className="flex items-center text-white text-2xl font-heading font-bold tracking-[0.12em]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-10 h-10 mr-3 max-[375px]:hidden shrink-0 border border-gold rounded-full p-1 text-gold"
                aria-hidden="true"
              >
                <path d="M32 14H24C12 14 6 22 6 32S12 50 24 50H31" />
                <path d="M27 40V14H44C60 14 60 34 44 34H27" />
                <path d="M39 34L57 50" />
                <path d="M15 40H20" />
                <path d="M10 32H20" />
              </svg>
              City<span className="text-gold">Ride</span>
            </NavLink>
          </div>
          <ul className="hidden items-center gap-8 lg:flex">
            <li>
              <NavLink
                to="/"
                end
                aria-current="page"
                className="relative block pb-1 text-sm font-semibold text-canvas/75 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cars"
                className="relative block pb-1 text-sm font-semibold text-canvas/75 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
              >
                Our Cars
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                aria-current="page"
                className="relative block pb-1 text-sm font-semibold text-canvas/75 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className="relative block pb-1 text-sm font-semibold text-canvas/75 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
              >
                Contact
              </NavLink>
            </li>
          </ul>
          {/* Fleet Booking and Account Buttons */}
          <div className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-6">
              <li>
                {signedIn ? (
                  <button
                    type="button"
                    className="text-sm font-semibold text-canvas/75 hover:text-white"
                    onClick={handleLogout}
                  >
                    Sign out
                  </button>
                ) : (
                  <Link
                    to="/login"
                    state={loginState}
                    className="whitespace-nowrap text-sm font-semibold text-canvas/75 transition-colors duration-300 hover:text-white"
                  >
                    Sign in
                  </Link>
                )}
              </li>
              <li>
                {!signedIn && (
                  <Link
                    to="/register"
                    state={loginState}
                    className="whitespace-nowrap text-sm font-semibold text-white"
                  >
                    Register
                  </Link>
                )}
              </li>
              <li>
                <Link
                  to="/#Booking"
                  className="whitespace-nowrap rounded bg-gold px-4 py-2 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-gold-hover"
                >
                  Book a Car
                </Link>
              </li>
              <li>
                <Link
                  to="/my-bookings"
                  aria-label="My account, view my bookings"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal text-white transition-colors duration-150 hover:border-canvas"
                >
                  <User className="h-5 w-5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
          <Link
            to="/#Booking"
            aria-label="Book a car"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded bg-gold px-3 text-sm font-semibold text-primary lg:hidden"
          >
            Book a car
          </Link>
        </nav>
      </header>
      <dialog
        ref={menuRef}
        onClick={handleMenuClick}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        className="fixed inset-y-0 left-0 m-0 h-full max-h-none w-72 max-w-[85vw] overflow-y-auto bg-primary p-5 text-white backdrop:bg-primary/50 motion-safe:open:animate-drawer-in "
      >
        <div className="flex items-center justify-between">
          <h2 id="mobile-menu-title" className="text-lg font-bold">
            CityRide Menu
          </h2>
          <form method="dialog">
            <button className="p-2" aria-label="Close menu" autoFocus>
              ✕
            </button>
          </form>
        </div>
        <nav aria-label="Mobile navigation" className="mt-6 grid gap-4">
          <NavLink
            to="/"
            end
            aria-current="page"
            className="aria-[current=page]:font-bold aria-[current=page]:text-gold"
          >
            Home
          </NavLink>
          <NavLink className="aria-[current=page]:text-gold" to="/cars">
            Our Cars
          </NavLink>
          <NavLink
            to="/about"
            aria-current="page"
            className="aria-[current=page]:font-bold aria-[current=page]:text-gold"
          >
            About Us
          </NavLink>
          <NavLink className="aria-[current=page]:text-gold" to="/contact">
            Contact
          </NavLink>
          <NavLink to="/my-bookings" className="aria-[current=page]:text-gold">
            {signedIn ? "My Bookings" : "My Account"}
          </NavLink>
          {signedIn && (
            <>
              <NavLink to="/favorites" className="aria-[current=page]:text-gold">
                My Favorites
              </NavLink>
              <NavLink to="/change-password" className="aria-[current=page]:text-gold">
                Security &amp; Password
              </NavLink>
            </>
          )}
          {signedIn ? (
            <button
              type="button"
              className="text-sm font-semibold text-canvas/75 hover:text-white"
              onClick={handleLogout}
            >
              Sign out
            </button>
          ) : (
            <Link to="/login" state={loginState}>Sign In</Link>
          )}
          {!signedIn && <Link to="/register" state={loginState}>Register</Link>}
          <Link
            to="/#Booking"
            className="rounded bg-gold px-4 py-3 font-semibold text-primary"
          >
            Book a Car
          </Link>
        </nav>
      </dialog>
    </>
  );
}
export default Header;
