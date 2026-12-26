import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlaneTakeoff,
  PlaneLanding,
  Timer,
  BadgePercent,
  CalendarDays,
  Users,
  Trash2,
  ArrowLeft,
  Plane,
  X,
} from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import { EmptyState, LoadingState } from "../../Components/ui/index.js";
import { showSuccess, showError } from "../../utils/alerts.js";

const FlightDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const from = searchParams.get("from") || "Mumbai";
  const to = searchParams.get("to") || "Delhi";
  const date = searchParams.get("date") || new Date().toISOString().split("T")[0];

  const [selectedClass, setSelectedClass] = useState(null);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("price-low");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showClassDialog, setShowClassDialog] = useState(false);
  const [showPassengerDialog, setShowPassengerDialog] = useState(false);
  const [passengers, setPassengers] = useState([{ name: "", age: "" }]);

  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/flight/search-flight?departure_station=${encodeURIComponent(
            from
          )}&destination_station=${encodeURIComponent(to)}&departure_time=${encodeURIComponent(
            date
          )}`
        );
        setFlights(response.data.data || []);
      } catch (error) {
        console.error("Error fetching flights:", error);
        setFlights([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFlights();
  }, [from, to, date]);

  const parseDuration = (duration = "") => {
    const parts = String(duration).match(/(\d+)h\s*(\d*)m?/);
    const hours = parts ? parseInt(parts[1], 10) : 0;
    const minutes = parts && parts[2] ? parseInt(parts[2], 10) : 0;
    return hours * 60 + minutes;
  };

  const sortedFlights = useMemo(() => {
    const copy = [...flights];
    copy.sort((a, b) => {
      const aPrice = a.seatsByClass?.economy?.price ?? 0;
      const bPrice = b.seatsByClass?.economy?.price ?? 0;
      const aSeats = a.seatsByClass?.economy?.available ?? 0;
      const bSeats = b.seatsByClass?.economy?.available ?? 0;
      switch (filter) {
        case "price-high":
          return bPrice - aPrice;
        case "duration-short":
          return parseDuration(a.duration) - parseDuration(b.duration);
        case "duration-long":
          return parseDuration(b.duration) - parseDuration(a.duration);
        case "seats-more":
          return bSeats - aSeats;
        case "seats-less":
          return aSeats - bSeats;
        default:
          return aPrice - bPrice;
      }
    });
    return copy;
  }, [flights, filter]);

  const handleBookNow = (flight) => {
    setSelectedFlight(flight);
    setShowClassDialog(true);
  };

  const handleClassSelection = (classType) => {
    if (selectedFlight.seatsByClass[classType].available === 0) {
      showError("Sold Out", `No seats available for ${classType} class.`);
      return;
    }
    setSelectedClass(classType);
    setShowClassDialog(false);
    setPassengers([{ name: "", age: "" }]);
    setShowPassengerDialog(true);
  };

  const handleAddPassenger = () => {
    if (passengers.length >= selectedFlight.seatsByClass[selectedClass].available) {
      showError(
        "Seat limit reached",
        `Only ${selectedFlight.seatsByClass[selectedClass].available} seats available.`
      );
      return;
    }
    setPassengers([...passengers, { name: "", age: "" }]);
  };

  const handleRemovePassenger = (index) => {
    if (passengers.length <= 1) return;
    setPassengers(passengers.filter((_, i) => i !== index));
  };

  const handlePassengerChange = (index, field, value) => {
    const next = [...passengers];
    next[index][field] = value;
    setPassengers(next);
  };

  const handlePassengerSubmit = async () => {
    for (const passenger of passengers) {
      if (!passenger.name.trim() || !passenger.age || Number(passenger.age) < 1) {
        showError("Incomplete Details", "Please provide a valid name and age for all passengers.");
        return;
      }
    }

    const token = Cookies.get("token") || localStorage.getItem("token");
    if (!token) {
      navigate("/login", { state: { from: window.location.pathname + window.location.search } });
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/flight/book-flight`,
        {
          schedule_id: selectedFlight.scheduleId,
          classType: selectedClass,
          date,
          passengers: passengers.map((p, index) => ({
            passengerNumber: index + 1,
            name: p.name,
            age: parseInt(p.age, 10),
          })),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.statusCode === 201) {
        const order = response.data.data.order;
        const options = {
          key: "rzp_test_ChC1v5xGnKuucU",
          amount: order.amount,
          currency: order.currency,
          name: "TripNest",
          description: `Flight booking ${from} → ${to}`,
          order_id: order.id,
          handler: async (payResp) => {
            await showSuccess(
              "Flight Booked!",
              `Payment ID: ${payResp.razorpay_payment_id}`,
              2000
            );
            navigate("/userdashboard");
          },
          theme: { color: "#e11d48" },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        showError("Booking Failed", response.data.message);
      }
    } catch (error) {
      console.error("Booking error:", error);
      showError("Booking Failed", "An error occurred while booking your flight.");
    } finally {
      setShowPassengerDialog(false);
    }
  };

  return (
    <div className="tn-page py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate("/booking/flight")} className="tn-btn-ghost mb-5 text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Modify Search</span>
        </button>

        {/* Route Header */}
        <div className="tn-card p-6 sm:p-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">
              Available Flights
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
              <span>{from}</span>
              <Plane className="w-5 h-5 text-rose-500" />
              <span>{to}</span>
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4 text-rose-500" />
              <span>{date}</span>
              <span className="mx-1">•</span>
              <span>{sortedFlights.length} flights found</span>
            </p>
          </div>
        </div>

        {/* Sort Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { label: "Lowest Price", value: "price-low" },
            { label: "Highest Price", value: "price-high" },
            { label: "Shortest Duration", value: "duration-short" },
            { label: "Longest Duration", value: "duration-long" },
            { label: "Most Seats", value: "seats-more" },
            { label: "Fewest Seats", value: "seats-less" },
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                filter === btn.value
                  ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-500/40"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Results */}
        {loading ? (
          <LoadingState label="Searching available flights..." />
        ) : sortedFlights.length === 0 ? (
          <EmptyState
            icon={Plane}
            title="No flights found"
            description={`No scheduled flights were found from ${from} to ${to} on ${date}.`}
            action={
              <button onClick={() => navigate("/booking/flight")} className="tn-btn-primary">
                Try Another Route
              </button>
            }
          />
        ) : (
          <div className="space-y-5">
            {sortedFlights.map((flight) => (
              <motion.div
                key={flight.id || flight.scheduleId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="tn-card p-6 hover:border-rose-300 dark:hover:border-rose-500/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                      <Plane className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {flight.airline}
                    </h2>
                  </div>
                  {flight.discount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-500/30">
                      <BadgePercent className="w-3.5 h-3.5" />
                      {flight.discount}% Off
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 mb-5">
                  <div className="flex items-center gap-3">
                    <PlaneTakeoff className="w-5 h-5 text-rose-500 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Departure</p>
                      <p className="text-base font-bold text-slate-900 dark:text-white">
                        {flight.departureTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Timer className="w-5 h-5 text-slate-400 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Duration</p>
                      <p className="text-base font-bold text-slate-900 dark:text-white">
                        {flight.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <PlaneLanding className="w-5 h-5 text-rose-500 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Arrival</p>
                      <p className="text-base font-bold text-slate-900 dark:text-white">
                        {flight.arrivalTime}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                  {["economy", "business", "first"].map((classType) => {
                    const cls = flight.seatsByClass?.[classType] || { available: 0, price: 0 };
                    return (
                      <div
                        key={classType}
                        className="rounded-xl p-3.5 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {classType}
                          </p>
                          <p
                            className={`text-xs font-semibold mt-0.5 ${
                              cls.available > 0
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400"
                            }`}
                          >
                            {cls.available > 0 ? `${cls.available} seats left` : "Sold out"}
                          </p>
                        </div>
                        <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                          ₹{cls.price}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => handleBookNow(flight)}
                    className="tn-btn-primary px-7 py-2.5 text-sm"
                  >
                    Select Class &amp; Book
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Class Selection Modal */}
      <AnimatePresence>
        {showClassDialog && selectedFlight && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md tn-card p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Select Cabin Class
                </h2>
                <button
                  onClick={() => setShowClassDialog(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {["economy", "business", "first"].map((classType) => {
                  const cls = selectedFlight.seatsByClass[classType];
                  const soldOut = cls.available === 0;
                  return (
                    <button
                      key={classType}
                      onClick={() => handleClassSelection(classType)}
                      disabled={soldOut}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                        soldOut
                          ? "opacity-50 cursor-not-allowed border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/40"
                          : "border-slate-200 dark:border-slate-700 hover:border-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                      }`}
                    >
                      <div className="text-left">
                        <p className="text-base font-bold capitalize text-slate-900 dark:text-white">
                          {classType}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {soldOut ? "Sold Out" : `${cls.available} seats available`}
                        </p>
                      </div>
                      <span className="text-lg font-extrabold text-rose-600 dark:text-rose-400">
                        ₹{cls.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Passenger Details Modal */}
      <AnimatePresence>
        {showPassengerDialog && selectedFlight && selectedClass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg tn-card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Passenger Details
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {selectedFlight.airline} • {selectedClass} Class
                  </p>
                </div>
                <button
                  onClick={() => setShowPassengerDialog(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {passengers.map((passenger, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Passenger {index + 1}
                      </span>
                      {passengers.length > 1 && (
                        <button
                          onClick={() => handleRemovePassenger(index)}
                          className="text-rose-500 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={passenger.name}
                        onChange={(e) => handlePassengerChange(index, "name", e.target.value)}
                        className="tn-input sm:col-span-2 py-2 text-sm"
                      />
                      <input
                        type="number"
                        min="1"
                        placeholder="Age"
                        value={passenger.age}
                        onChange={(e) => handlePassengerChange(index, "age", e.target.value)}
                        className="tn-input py-2 text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleAddPassenger}
                className="tn-btn-secondary w-full mt-4 text-sm"
              >
                <Users className="w-4 h-4 text-rose-500" />
                <span>Add Passenger</span>
              </button>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setShowPassengerDialog(false)}
                  className="tn-btn-ghost flex-1"
                >
                  Cancel
                </button>
                <button onClick={handlePassengerSubmit} className="tn-btn-primary flex-1">
                  Confirm &amp; Pay
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FlightDetails;
