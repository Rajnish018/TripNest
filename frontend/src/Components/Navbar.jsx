import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Plane,
  Bed,
  Car,
  ChevronDown,
  LogIn,
  UserPlus,
  LayoutDashboard,
  UserCircle,
  LogOut,
  Shield,
  Briefcase,
  User,
} from "lucide-react";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { BrandLogo, ThemeToggle } from "./ui/index.js";

const Navbar = () => {
  const [auth, setAuth] = useState({
    isLoggedIn: false,
    role: null,
    name: "",
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const token = Cookies.get("token") || localStorage.getItem("token");
    const ridertoken = localStorage.getItem("ridertoken") || Cookies.get("ridertoken");

    if (ridertoken) {
      let name = "Driver";
      try {
        const d = jwtDecode(ridertoken);
        name = d.name || d.email || "Driver";
      } catch {}
      setAuth({ isLoggedIn: true, role: "rider", name });
    } else if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.hotel_owner) {
          setAuth({
            isLoggedIn: true,
            role: "hotel_owner",
            name: decoded.hotel_owner?.name || "Hotel Partner",
          });
        } else if (decoded.flight_admin || decoded.airline) {
          setAuth({
            isLoggedIn: true,
            role: "airline_owner",
            name: decoded.name || "Airline Partner",
          });
        } else if (decoded.user?.type === "admin") {
          setAuth({
            isLoggedIn: true,
            role: "admin",
            name: decoded.user?.name || "Admin",
          });
        } else {
          setAuth({
            isLoggedIn: true,
            role: "user",
            name: decoded.user?.name || "Traveler",
          });
        }
      } catch {
        setAuth({ isLoggedIn: false, role: null, name: "" });
      }
    } else {
      setAuth({ isLoggedIn: false, role: null, name: "" });
    }
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("scroll", onScroll);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("ridertoken");
    localStorage.removeItem("token");
    localStorage.removeItem("ridertoken");
    setAuth({ isLoggedIn: false, role: null, name: "" });
    setIsMenuOpen(false);
    navigate("/");
  };

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const linkClass = (path) =>
    `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
      isActive(path)
        ? "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15"
        : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80"
    }`;

  const getDashboardLink = () => {
    switch (auth.role) {
      case "admin":
        return { to: "/super/dashboard/hotel", label: "Admin Console", icon: Shield };
      case "hotel_owner":
        return { to: "/hotelowner/dashboard/hotel", label: "Hotel Portal", icon: LayoutDashboard };
      case "airline_owner":
        return { to: "/airline-owner/dashboard/flights", label: "Airline Portal", icon: LayoutDashboard };
      case "rider":
        return { to: "/booking/riderdashboard", label: "Driver Hub", icon: LayoutDashboard };
      default:
        return { to: "/userdashboard", label: "My Trips", icon: User };
    }
  };

  const dashInfo = getDashboardLink();
  const DashIcon = dashInfo.icon;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? "bg-white/90 dark:bg-[#090d16]/90 backdrop-blur-xl border-slate-200/80 dark:border-slate-800/80 shadow-sm"
          : "bg-white/80 dark:bg-[#090d16]/80 backdrop-blur-md border-slate-200/50 dark:border-slate-800/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="shrink-0 hover:opacity-90 transition-opacity">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link to="/" className={linkClass("/")}>
            Home
          </Link>

          {/* Bookings Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "booking" ? null : "booking")
              }
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                isActive("/booking/")
                  ? "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15"
                  : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80"
              }`}
            >
              <span>Book</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === "booking" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openDropdown === "booking" && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50"
                >
                  {[
                    { to: "/booking/hotel", icon: Bed, title: "Hotels", desc: "Curated stays worldwide" },
                    { to: "/booking/flight", icon: Plane, title: "Flights", desc: "Compare & book routes" },
                    { to: "/booking/cab", icon: Car, title: "Cabs", desc: "Reliable city & outstation" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Partners Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "partners" ? null : "partners")
              }
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all cursor-pointer"
            >
              <Briefcase className="w-4 h-4 text-slate-400" />
              <span>Partners</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === "partners" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openDropdown === "partners" && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50"
                >
                  {[
                    { to: "/login/hotel", icon: Bed, title: "Hotel Owner Portal", desc: "Manage rooms & bookings" },
                    { to: "/login/airline", icon: Plane, title: "Airline Portal", desc: "Manage flights & seats" },
                    { to: "/booking/riderlogin", icon: Car, title: "Driver Portal", desc: "Accept & complete rides" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/about" className={linkClass("/about")}>
            About
          </Link>
          <Link to="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-2.5">
          <ThemeToggle />

          {auth.isLoggedIn ? (
            <>
              <Link
                to={dashInfo.to}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-rose-300 dark:hover:border-rose-500/40 transition-colors"
              >
                <DashIcon className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>{dashInfo.label}</span>
              </Link>
              {auth.role === "rider" && (
                <Link
                  to="/riderprofile"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Driver Profile"
                >
                  <UserCircle className="w-5 h-5" />
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="tn-btn-ghost text-sm font-semibold px-3.5 py-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
              <Link to="/register" className="tn-btn-primary text-sm px-4 py-2">
                <UserPlus className="w-4 h-4" />
                <span>Get Started</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1623]"
          >
            <div className="px-4 py-4 space-y-1">
              <Link to="/" className={`block ${linkClass("/")}`}>
                Home
              </Link>

              <p className="px-3.5 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Bookings
              </p>
              <Link to="/booking/hotel" className={`flex items-center gap-2.5 ${linkClass("/booking/hotel")}`}>
                <Bed className="w-4 h-4 text-rose-500" /> Hotels
              </Link>
              <Link to="/booking/flight" className={`flex items-center gap-2.5 ${linkClass("/booking/flight")}`}>
                <Plane className="w-4 h-4 text-rose-500" /> Flights
              </Link>
              <Link to="/booking/cab" className={`flex items-center gap-2.5 ${linkClass("/booking/cab")}`}>
                <Car className="w-4 h-4 text-rose-500" /> Cabs
              </Link>

              <p className="px-3.5 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Company
              </p>
              <Link to="/about" className={`block ${linkClass("/about")}`}>
                About Us
              </Link>
              <Link to="/contact" className={`block ${linkClass("/contact")}`}>
                Contact
              </Link>

              <p className="px-3.5 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Partner Portals
              </p>
              <div className="grid grid-cols-3 gap-2 px-1 py-1">
                <Link
                  to="/login/hotel"
                  className="text-center py-2 px-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  Hotel
                </Link>
                <Link
                  to="/login/airline"
                  className="text-center py-2 px-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  Airline
                </Link>
                <Link
                  to="/booking/riderlogin"
                  className="text-center py-2 px-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  Driver
                </Link>
              </div>

              <div className="pt-4 mt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                {auth.isLoggedIn ? (
                  <>
                    <Link to={dashInfo.to} className="tn-btn-secondary w-full">
                      <DashIcon className="w-4 h-4 text-rose-500" />
                      <span>{dashInfo.label}</span>
                    </Link>
                    {auth.role === "rider" && (
                      <Link to="/riderprofile" className="tn-btn-secondary w-full">
                        <UserCircle className="w-4 h-4" />
                        <span>Driver Profile</span>
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="tn-btn-primary w-full"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/login" className="tn-btn-secondary w-full">
                      Sign In
                    </Link>
                    <Link to="/register" className="tn-btn-primary w-full">
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
