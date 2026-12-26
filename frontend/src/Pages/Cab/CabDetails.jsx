import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Users, X, Car, Star, Search, Lock, LogIn, RotateCcw } from "lucide-react";
import { BASE_URL } from "../../../config";
import { PageHeader, EmptyState, LoadingState } from "../../Components/ui/index.js";

const CabDetails = () => {
  const [seatFilter, setSeatFilter] = useState("");
  const [modelFilter, setModelFilter] = useState("");
  const [selectedCab, setSelectedCab] = useState(null);
  const [cabs, setCabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const navigate = useNavigate();

  const checkUserLogin = (id) => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate(`/booking/confirmbooking/${id}`);
    } else {
      setShowLoginPrompt(true);
    }
  };

  useEffect(() => {
    const fetchCabs = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${BASE_URL}/api/Rv/vehicle/getallvehicle`);
        const data = await response.json();
        setCabs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching cabs:", error);
        setCabs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCabs();
  }, []);

  const filteredCabs = useMemo(
    () =>
      cabs.filter((cab) => {
        const seatMatch = !seatFilter || cab.seating_capacity >= parseInt(seatFilter, 10);
        const modelMatch =
          !modelFilter ||
          cab.vehicle_type?.toLowerCase().includes(modelFilter.toLowerCase());
        return seatMatch && modelMatch;
      }),
    [seatFilter, modelFilter, cabs]
  );

  const filtersApplied = seatFilter || modelFilter;

  const getCabImg = (cab) =>
    cab.vehicle_image
      ? `${BASE_URL}/${cab.vehicle_image.replace(/\\/g, "/")}`
      : "https://cdn.pixabay.com/photo/2017/01/20/00/30/taxi-1999478_960_720.jpg";

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <PageHeader
          badge="TripNest Cabs"
          title="Find your perfect ride"
          subtitle="Verified hatchbacks, sedans, and SUVs with transparent per-km fares and OTP-secured trips."
        />

        {/* Filters */}
        <div className="tn-card p-5 sm:p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label className="tn-label">Seats Needed</label>
              <div className="relative">
                <Users className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={seatFilter}
                  onChange={(e) => setSeatFilter(e.target.value)}
                  className="tn-input pl-10 cursor-pointer"
                >
                  <option value="">Any Seats</option>
                  <option value="2">2+ Seats</option>
                  <option value="4">4+ Seats</option>
                  <option value="6">6+ Seats</option>
                  <option value="8">8+ Seats</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-5">
              <label className="tn-label">Cab Type</label>
              <div className="relative">
                <Search className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="SUV, Sedan, Hatchback..."
                  value={modelFilter}
                  onChange={(e) => setModelFilter(e.target.value)}
                  className="tn-input pl-10"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <button
                type="button"
                onClick={() => {
                  setSeatFilter("");
                  setModelFilter("");
                }}
                disabled={!filtersApplied}
                className="tn-btn-secondary w-full py-2.5 disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Cab Grid */}
        {loading ? (
          <LoadingState label="Loading available cabs..." />
        ) : filteredCabs.length === 0 ? (
          <EmptyState
            icon={Car}
            title="No cabs match your filters"
            description="Try adjusting seating capacity or clearing your vehicle type search."
            action={
              filtersApplied && (
                <button
                  onClick={() => {
                    setSeatFilter("");
                    setModelFilter("");
                  }}
                  className="tn-btn-primary"
                >
                  Clear All Filters
                </button>
              )
            }
          />
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {filteredCabs.length} {filteredCabs.length === 1 ? "Cab" : "Cabs"} Available
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Showing {filteredCabs.length} of {cabs.length} vehicles
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCabs.map((cab) => (
                <motion.div
                  key={cab._id}
                  whileHover={{ y: -4 }}
                  className="tn-card overflow-hidden flex flex-col hover:border-rose-300 dark:hover:border-rose-500/40"
                >
                  <div className="relative h-48 bg-slate-200 dark:bg-slate-800">
                    <img
                      src={getCabImg(cab)}
                      alt={cab.vehicle_type || "Cab"}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://cdn.pixabay.com/photo/2017/01/20/00/30/taxi-1999478_960_720.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-900/90 text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1 shadow-sm">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {cab.rating || "4.5"}
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                      <h3 className="text-lg font-bold">{cab.vehicle_type}</h3>
                      <span className="text-base font-extrabold text-rose-300">
                        ₹{cab.perKm_price?.toLocaleString("en-IN")}/km
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="space-y-1 text-sm">
                      <p className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                        <Users className="w-4 h-4 text-rose-500" />
                        <span>{cab.seating_capacity} seats</span>
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {cab.vehicle_number}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedCab(cab)}
                      className="tn-btn-primary text-xs px-4 py-2"
                    >
                      View &amp; Book
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Cab Details Modal */}
      <AnimatePresence>
        {selectedCab && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
            onClick={() => setSelectedCab(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md tn-card overflow-hidden relative"
            >
              <button
                onClick={() => setSelectedCab(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 cursor-pointer shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-52 bg-slate-200 dark:bg-slate-800 relative">
                <img
                  src={getCabImg(selectedCab)}
                  alt={selectedCab.vehicle_type}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {selectedCab.vehicle_type || "Premium Cab"}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">
                      {selectedCab.vehicle_number}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-extrabold text-rose-600 dark:text-rose-400">
                      ₹{selectedCab.perKm_price?.toLocaleString("en-IN")}/km
                    </p>
                    <p className="text-[11px] text-slate-500">excl. taxes</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      Seating
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                      <Users className="w-4 h-4 text-rose-500" />
                      {selectedCab.seating_capacity || 4} seats
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      Rating
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      {selectedCab.rating || "4.5"} / 5
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => selectedCab._id && checkUserLogin(selectedCab._id)}
                  className="tn-btn-primary w-full py-3"
                >
                  <Car className="w-4 h-4" />
                  <span>Book This Cab</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Login Prompt Modal */}
      <AnimatePresence>
        {showLoginPrompt && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
            onClick={() => setShowLoginPrompt(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm tn-card p-7 text-center relative"
            >
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                Sign in required
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Please sign in to your TripNest account to confirm this cab booking.
              </p>
              <button
                onClick={() => {
                  setShowLoginPrompt(false);
                  navigate("/login", { state: { from: "/booking/cab" } });
                }}
                className="tn-btn-primary w-full py-2.5"
              >
                <LogIn className="w-4 h-4" />
                <span>Go to Sign In</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CabDetails;
