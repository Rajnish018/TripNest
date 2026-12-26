import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Plane, ArrowRightLeft, ShieldCheck, Clock, Sparkles } from "lucide-react";

const FlightSearch = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (from && to && date) {
      navigate(
        `/booking/flightdetails?from=${encodeURIComponent(from)}&to=${encodeURIComponent(
          to
        )}&date=${encodeURIComponent(date)}`
      );
    }
  };

  const popularRoutes = [
    { from: "Mumbai", to: "Delhi" },
    { from: "Bangalore", to: "Goa" },
    { from: "Delhi", to: "Kolkata" },
    { from: "Hyderabad", to: "Chennai" },
  ];

  return (
    <div className="tn-page">
      {/* Banner */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop"
          alt="Flight in sky"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/55 to-slate-950/85" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-rose-200 mb-4">
            <Plane className="w-3.5 h-3.5" /> TripNest Flights
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Where are you flying next?
          </h1>
          <p className="mt-3 text-slate-200 text-sm sm:text-base max-w-xl mx-auto">
            Compare schedules, cabin classes, and instant fares across trusted airlines.
          </p>
        </div>
      </section>

      {/* Search Card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 pb-20">
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="tn-card p-6 sm:p-8 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label htmlFor="fl-from" className="tn-label">
                From
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="fl-from"
                  type="text"
                  placeholder="Departure city (e.g., Mumbai)"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="tn-input pl-10"
                  required
                />
              </div>
            </div>

            <div className="hidden md:flex md:col-span-1 justify-center pb-1">
              <button
                type="button"
                onClick={handleSwap}
                title="Swap cities"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-4">
              <label htmlFor="fl-to" className="tn-label">
                To
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="fl-to"
                  type="text"
                  placeholder="Destination city (e.g., Delhi)"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="tn-input pl-10"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="fl-date" className="tn-label">
                Departure Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="fl-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="tn-input pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Popular:</span>
              {popularRoutes.map((route) => (
                <button
                  key={`${route.from}-${route.to}`}
                  type="button"
                  onClick={() => {
                    setFrom(route.from);
                    setTo(route.to);
                  }}
                  className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400 text-slate-700 dark:text-slate-300 font-medium transition-colors cursor-pointer"
                >
                  {route.from} → {route.to}
                </button>
              ))}
            </div>

            <button type="submit" className="tn-btn-primary px-8 py-3 shrink-0">
              <Search className="w-4 h-4" />
              <span>Search Flights</span>
            </button>
          </div>
        </motion.form>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
          {[
            { icon: Sparkles, title: "Economy, Business & First", desc: "Compare real-time seat availability across all classes." },
            { icon: ShieldCheck, title: "Secure Razorpay Checkout", desc: "Instant booking confirmation with verified receipts." },
            { icon: Clock, title: "Live Schedule Updates", desc: "Always see accurate departure, arrival, and duration info." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="tn-card p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FlightSearch;
