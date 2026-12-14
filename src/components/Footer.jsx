import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router";
function Footer() {
  return (
    <>
      <footer className="bg-primary text-white border-t border-charcoal py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-white">
                City<span className="text-gold">Ride</span>
              </h2>
              <p className="text-sm text-canvas/75 leading-6">
                Experience premium car rentals with comfort, style, and
                exceptional service.
              </p>
            </div>
            <div>
              {/* Quick Links */}
              <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
              <nav>
                <ul className="space-y-2 text-sm text-canvas/75">
                  <li>
                    <Link
                      to="/"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/cars"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      Our Cars
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div>
              {/* Fleet Categories */}
              <h3 className="text-xl font-bold mb-4 text-white">
                Fleet Categories
              </h3>
              <ul className="space-y-2 text-sm text-canvas/75">
                <li>
                  <Link
                    to="/cars?category=luxury"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Luxury &amp; Premium
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cars?category=performance"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Performance
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cars?category=exotic"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Electric &amp; Hybrid
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cars?category=economy"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Economy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cars?category=suv"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    SUVs &amp; Minivans
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-5">
              {/* Contact and Concierge */}
              <h3 className="text-xl font-bold text-white">
                Contact &amp; Concierge
              </h3>
              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-white font-semibold text-lg">
                    Phone: +970 599 564
                  </p>
                  <p className="text-sm text-canvas/75">24/7 Customer Support</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-white font-semibold text-lg">
                    Email: info@cityride.com
                  </p>
                  <p className="text-sm text-canvas/75">Direct Reservation Desk</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-white font-semibold text-lg">
                    Address: Nablus, Palestine
                  </p>
                  <p className="text-sm text-canvas/75">CityRide Main Office</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-charcoal pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-canvas/75">
              © 2026 CityRide. All rights reserved.
            </p>
            <nav
              aria-label="Legal Links"
              className="flex flex-wrap items-center divide-x divide-charcoal"
            >
              <Link
                to="/terms"
                className="px-4 text-sm text-canvas/75 transition-colors duration-300 hover:text-white"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                to="/terms#Data-Protection-&-Privacy"
                className="px-4 text-sm text-canvas/75 transition-colors duration-300 hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms#acceptance-of-terms"
                className="px-4 text-sm text-canvas/75 transition-colors duration-300 hover:text-white"
              >
                Rental Agreement
              </Link>
              <Link
                to="/change-password"
                className="px-4 text-sm text-canvas/75 transition-colors duration-300 hover:text-white"
              >
                Security
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
export default Footer;
