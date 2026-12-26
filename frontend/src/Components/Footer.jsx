import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { BrandLogo } from "./ui/index.js";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#0b101b] border-t border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <BrandLogo size="md" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
              Your all-in-one platform to compare and book flights, curated hotels, and reliable cabs effortlessly.
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              {[
                { Icon: FaFacebookF, label: "Facebook" },
                { Icon: FaTwitter, label: "Twitter" },
                { Icon: FaInstagram, label: "Instagram" },
                { Icon: FaLinkedinIn, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-rose-600 hover:border-rose-600 hover:text-white transition-all duration-150"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Hotels & Stays", to: "/booking/hotel" },
                { label: "Flights", to: "/booking/flight" },
                { label: "Cab Rentals", to: "/booking/cab" },
                { label: "About TripNest", to: "/about" },
                { label: "Contact Support", to: "/contact" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partner With Us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Partners
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "List Your Hotel", to: "/register/hotel/owner" },
                { label: "Hotel Owner Login", to: "/login/hotel" },
                { label: "Register Airline", to: "/register/airline" },
                { label: "Airline Owner Login", to: "/login/airline" },
                { label: "Drive With TripNest", to: "/booking/ridersignup" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <span>support@tripnest.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>123 Travel Lane, Adventure City, CA 94103</span>
              </li>
            </ul>
            <Link to="/contact" className="tn-btn-secondary mt-5 text-sm py-2 px-4">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} TripNest. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
              Support
            </Link>
            <Link to="/login" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
