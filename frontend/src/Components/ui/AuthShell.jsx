import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Hotel,
  Plane,
  Car,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Headphones,
} from "lucide-react";
import BrandLogo from "./BrandLogo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const ROLE_TABS = [
  {
    id: "traveler",
    label: "Traveler",
    icon: User,
    loginPath: "/login",
    registerPath: "/register",
  },
  {
    id: "hotel",
    label: "Hotel",
    icon: Hotel,
    loginPath: "/login/hotel",
    registerPath: "/register/hotel/owner",
  },
  {
    id: "airline",
    label: "Airline",
    icon: Plane,
    loginPath: "/login/airline",
    registerPath: "/register/airline",
  },
  {
    id: "rider",
    label: "Driver",
    icon: Car,
    loginPath: "/booking/riderlogin",
    registerPath: "/booking/ridersignup",
  },
];

const HERO_IMAGES = {
  traveler:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
  hotel:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",
  airline:
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
  rider:
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1600&auto=format&fit=crop",
};

const ROLE_COPY = {
  traveler: {
    eyebrow: "All-in-One Travel Hub",
    headline: "Book flights, stays & cabs in one seamless place.",
    subtext:
      "Access your upcoming trips, instant e-tickets, verified stays, and on-demand rides with your TripNest traveler account.",
  },
  hotel: {
    eyebrow: "TripNest Partner Portal",
    headline: "Showcase your property to travelers worldwide.",
    subtext:
      "Manage rooms, dynamic pricing, live reservations, and guest ratings from one refined owner workspace.",
  },
  airline: {
    eyebrow: "TripNest Aviation Portal",
    headline: "Operate routes, schedules & seats effortlessly.",
    subtext:
      "Publish flights, monitor cabin inventory, and track passenger bookings in real time.",
  },
  rider: {
    eyebrow: "TripNest Driver Portal",
    headline: "Drive on your schedule & grow your earnings.",
    subtext:
      "Accept ride requests, verify trips securely with OTP, and manage your registered fleet.",
  },
};

const AuthShell = ({
  role = "traveler",
  mode = "login",
  title,
  subtitle,
  showRoleSwitcher = true,
  footer,
  children,
  maxWidth = "max-w-md",
}) => {
  const copy = ROLE_COPY[role] || ROLE_COPY.traveler;
  const heroImage = HERO_IMAGES[role] || HERO_IMAGES.traveler;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200">
      {/* Left Visual Hero Panel */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative overflow-hidden flex-col justify-between p-10 xl:p-14 bg-slate-900 text-white">
        <img
          src={heroImage}
          alt={copy.eyebrow}
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/70 to-[#090d16]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-950/35 to-transparent" />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <BrandLogo size="lg" showTagline inverted />
          </Link>
        </div>

        <motion.div
          key={role}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 max-w-lg"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-rose-200 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight tracking-tight text-white mb-4">
            {copy.headline}
          </h2>
          <p className="text-slate-200/90 text-base leading-relaxed mb-8">
            {copy.subtext}
          </p>

          <div className="grid grid-cols-2 gap-3.5 pt-6 border-t border-white/15">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">Verified &amp; Secure</p>
                <p className="text-xs text-slate-300/80">OTP-protected accounts &amp; payments</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Headphones className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">24/7 Support</p>
                <p className="text-xs text-slate-300/80">Dedicated traveler &amp; partner care</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} TripNest. All rights reserved.
        </div>
      </div>

      {/* Right Auth Form Panel */}
      <div className="lg:col-span-7 xl:col-span-6 flex flex-col min-h-screen">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-5">
          <div className="flex items-center gap-3">
            <Link to="/" className="lg:hidden">
              <BrandLogo size="sm" />
            </Link>
            <Link
              to="/"
              className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="lg:hidden text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-rose-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800"
            >
              Home
            </Link>
            <ThemeToggle />
          </div>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center px-5 sm:px-8 pb-10 pt-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`w-full ${maxWidth}`}
          >
            {showRoleSwitcher && (
              <div className="mb-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  {mode === "register" ? "Register as" : "Sign in as"}
                </p>
                <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60">
                  {ROLE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = role === tab.id;
                    const target = mode === "register" ? tab.registerPath : tab.loginPath;
                    return (
                      <Link
                        key={tab.id}
                        to={target}
                        className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                          active
                            ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="tn-card p-6 sm:p-8">
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {subtitle}
                  </p>
                )}
              </div>

              {children}

              {footer && (
                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 text-sm text-center text-slate-600 dark:text-slate-400">
                  {footer}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthShell;
