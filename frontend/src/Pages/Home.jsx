import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Plane,
  Bed,
  Car,
  Search,
  MapPin,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Clock,
  Globe,
  Star,
  Building2,
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [searchTab, setSearchTab] = useState("hotels");
  const [flightForm, setFlightForm] = useState({ from: "", to: "", date: "" });
  const [hotelQuery, setHotelQuery] = useState("");

  const stats = [
    { label: "Happy Travelers", value: "100K+", icon: Globe },
    { label: "Destinations", value: "500+", icon: MapPin },
    { label: "Partner Hotels", value: "10K+", icon: Building2 },
    { label: "Guest Satisfaction", value: "98%", icon: Star },
  ];

  const places = [
    {
      id: 1,
      name: "Bali, Indonesia",
      tag: "Island Escape",
      image:
        "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      id: 2,
      name: "Paris, France",
      tag: "City & Culture",
      image:
        "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      id: 3,
      name: "Santorini, Greece",
      tag: "Coastal Views",
      image:
        "https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      id: 4,
      name: "Tokyo, Japan",
      tag: "Urban Adventure",
      image:
        "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
  ];

  const services = [
    {
      title: "Hotels & Stays",
      desc: "Handpicked boutique stays, luxury resorts, and budget-friendly rooms with verified guest reviews.",
      icon: Bed,
      link: "/booking/hotel",
      cta: "Browse Hotels",
      accent: "from-rose-500 to-orange-500",
    },
    {
      title: "Flights",
      desc: "Compare fares, schedules, and cabin classes across trusted airlines with instant confirmation.",
      icon: Plane,
      link: "/booking/flight",
      cta: "Search Flights",
      accent: "from-sky-500 to-indigo-500",
    },
    {
      title: "Cab Rentals",
      desc: "Book comfortable hatchbacks, sedans, and SUVs with OTP-verified drivers for safe journeys.",
      icon: Car,
      link: "/booking/cab",
      cta: "Book a Cab",
      accent: "from-emerald-500 to-teal-500",
    },
  ];

  const partnerOptions = [
    {
      name: "Hotel Owner",
      desc: "List your property, manage room inventory, track bookings, and view guest ratings.",
      icon: Bed,
      registerLink: "/register/hotel/owner",
      loginLink: "/login/hotel",
    },
    {
      name: "Airline Partner",
      desc: "Publish routes, configure flight classes, and monitor live passenger manifests.",
      icon: Plane,
      registerLink: "/register/airline",
      loginLink: "/login/airline",
    },
    {
      name: "Cab Driver",
      desc: "Add your vehicles, accept ride requests, and complete trips with secure OTP verification.",
      icon: Car,
      registerLink: "/booking/ridersignup",
      loginLink: "/booking/riderlogin",
    },
  ];

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (searchTab === "flights") {
      if (flightForm.from && flightForm.to && flightForm.date) {
        navigate(
          `/booking/flightdetails?from=${encodeURIComponent(
            flightForm.from
          )}&to=${encodeURIComponent(flightForm.to)}&date=${encodeURIComponent(
            flightForm.date
          )}`
        );
      } else {
        navigate("/booking/flight");
      }
    } else if (searchTab === "hotels") {
      navigate("/booking/hotel", {
        state: hotelQuery ? { query: hotelQuery } : undefined,
      });
    } else {
      navigate("/booking/cab");
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100">
      {/* Hero Section */}
      <section className="relative min-h-[86vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden bg-slate-900">
        <img
          src="https://images.unsplash.com/photo-1555057918-9aadd809fb71?q=80&w=2070&auto=format&fit=crop"
          alt="Scenic travel destination"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/55 to-slate-950/85" />

        <div className="relative z-10 max-w-5xl w-full mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white mb-6"
          >
            <Sparkles className="w-4 h-4 text-rose-400" />
            All-in-One Travel Booking Platform
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto"
          >
            Plan less, explore more with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300">
              TripNest
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed"
          >
            Discover curated hotels, compare flight schedules, and book reliable cabs—all inside one seamless, secure workspace.
          </motion.p>

          {/* Interactive Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 max-w-4xl mx-auto rounded-2xl bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl border border-white/40 dark:border-slate-700/80 shadow-2xl p-4 sm:p-5 text-left"
          >
            {/* Tabs */}
            <div className="flex items-center gap-1.5 mb-4 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl w-fit">
              {[
                { id: "hotels", label: "Hotels", icon: Bed },
                { id: "flights", label: "Flights", icon: Plane },
                { id: "cabs", label: "Cabs", icon: Car },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = searchTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSearchTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleQuickSearch}>
              {searchTab === "hotels" && (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-9 relative">
                    <MapPin className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={hotelQuery}
                      onChange={(e) => setHotelQuery(e.target.value)}
                      placeholder="Where would you like to stay? City, area, or hotel name..."
                      className="tn-input pl-10"
                    />
                  </div>
                  <button type="submit" className="sm:col-span-3 tn-btn-primary w-full">
                    <Search className="w-4 h-4" />
                    <span>Find Hotels</span>
                  </button>
                </div>
              )}

              {searchTab === "flights" && (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-3 relative">
                    <MapPin className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={flightForm.from}
                      onChange={(e) =>
                        setFlightForm((p) => ({ ...p, from: e.target.value }))
                      }
                      placeholder="From city"
                      className="tn-input pl-10"
                    />
                  </div>
                  <div className="sm:col-span-3 relative">
                    <MapPin className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={flightForm.to}
                      onChange={(e) =>
                        setFlightForm((p) => ({ ...p, to: e.target.value }))
                      }
                      placeholder="To city"
                      className="tn-input pl-10"
                    />
                  </div>
                  <div className="sm:col-span-3 relative">
                    <Calendar className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={flightForm.date}
                      onChange={(e) =>
                        setFlightForm((p) => ({ ...p, date: e.target.value }))
                      }
                      className="tn-input pl-10"
                    />
                  </div>
                  <button type="submit" className="sm:col-span-3 tn-btn-primary w-full">
                    <Search className="w-4 h-4" />
                    <span>Search Flights</span>
                  </button>
                </div>
              )}

              {searchTab === "cabs" && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-1">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                      <Car className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Need a comfortable ride?
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Browse verified hatchbacks, sedans &amp; SUVs with transparent per-km rates.
                      </p>
                    </div>
                  </div>
                  <button type="submit" className="tn-btn-primary w-full sm:w-auto shrink-0">
                    <span>Explore Cabs</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="tn-card p-5 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-3">
            Plan Your Trip
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Everything you need for the journey
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Book your stay, flight, and airport pickup together with unified trip tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="tn-card p-7 flex flex-col hover:-translate-y-1 hover:border-rose-200 dark:hover:border-rose-500/40"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center shadow-lg mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {service.desc}
                </p>
                <Link
                  to={service.link}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:gap-3 transition-all"
                >
                  <span>{service.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="bg-white dark:bg-[#0d1320] border-y border-slate-200 dark:border-slate-800/70 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-3">
                Trending Now
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Popular Destinations
              </h2>
            </div>
            <Link
              to="/booking/hotel"
              className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:underline"
            >
              <span>Explore all stays</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {places.map((place) => (
              <Link
                key={place.id}
                to="/booking/hotel"
                className="group relative h-80 rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-800"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
                    {place.tag}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h3 className="text-xl font-bold">{place.name}</h3>
                  <p className="text-xs text-slate-200/90 mt-1 flex items-center gap-1">
                    Discover stays &amp; flights
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why TripNest */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Secure & Verified Bookings",
              desc: "OTP verification, encrypted payments via Razorpay, and trusted partners across every vertical.",
            },
            {
              icon: Clock,
              title: "Real-Time Management",
              desc: "Track flights, hotel check-ins, and cab rides live from a single unified traveler dashboard.",
            },
            {
              icon: Sparkles,
              title: "Seamless Experience",
              desc: "Light and dark modes, instant booking confirmations, and dedicated 24/7 travel support.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="tn-card p-6">
                <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Partner Portals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30 mb-3">
              Grow With TripNest
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Partner Portals for Your Business
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">
              Join thousands of hospitality brands, airlines, and drivers managing operations seamlessly on TripNest.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {partnerOptions.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.name}
                  className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-6 flex flex-col transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed flex-1">
                    {partner.desc}
                  </p>
                  <div className="mt-6 flex items-center gap-2.5">
                    <Link
                      to={partner.registerLink}
                      className="flex-1 text-center py-2.5 px-3 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors"
                    >
                      Register
                    </Link>
                    <Link
                      to={partner.loginLink}
                      className="flex-1 text-center py-2.5 px-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
