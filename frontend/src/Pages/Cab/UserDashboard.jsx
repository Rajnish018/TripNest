import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import {
  User,
  Bell,
  Plane,
  Hotel,
  Car,
  CreditCard,
  CalendarDays,
  MapPin,
  Edit3,
  X,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { BASE_URL } from "../../../config";
import { PageHeader, StatCard, StatusBadge, EmptyState } from "../../Components/ui/index.js";
import { showSuccess, showError, showConfirm } from "../../utils/alerts.js";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [cabs, setCabs] = useState([]);
  const [activeTab, setActiveTab] = useState("hotels");
  const [user, setUser] = useState({ name: "Traveler", email: "", contact: "" });
  const [editedUser, setEditedUser] = useState({ name: "", email: "", contact: "" });
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedHotelBooking, setSelectedHotelBooking] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "Welcome to your TripNest traveler dashboard!",
      type: "info",
      createdAt: new Date(Date.now() - 1000 * 60 * 15),
    },
    {
      id: 2,
      message: "Manage flights, hotel stays, and cab rides in one place.",
      type: "success",
      createdAt: new Date(Date.now() - 1000 * 60 * 120),
    },
  ]);

  const transactions = [
    { id: 1, amount: 1250, status: "Paid", method: "Credit Card", date: new Date(Date.now() - 1000 * 60 * 60 * 2) },
    { id: 2, amount: 3200, status: "Paid", method: "UPI", date: new Date(Date.now() - 1000 * 60 * 60 * 24) },
    { id: 3, amount: 1800, status: "Pending", method: "Net Banking", date: new Date(Date.now() - 1000 * 60 * 60 * 48) },
  ];

  useEffect(() => {
    const token = localStorage.getItem("token") || Cookies.get("token");
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      const decoded = jwtDecode(token);
      if (decoded.user) {
        setUserId(decoded.user._id);
        const profile = {
          name: decoded.user.name || "Traveler",
          email: decoded.user.email || "",
          contact: decoded.user.contact || "",
        };
        setUser(profile);
        setEditedUser(profile);
      }
    } catch (error) {
      console.error("Invalid token:", error);
    }

    const fetchFlights = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/flight/get-bookings`, {
          headers: { Authorization: `Bearer ${Cookies.get("token") || token}` },
        });
        setFlights(res.data.data || []);
      } catch (error) {
        console.error("Error fetching flight bookings:", error);
      }
    };
    fetchFlights();
  }, [navigate]);

  useEffect(() => {
    if (!userId) return;

    const fetchCabs = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/user/getbooking/${userId}`);
        const data = await res.json();
        setCabs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching cab bookings:", error);
      }
    };

    const fetchHotels = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/booking/hotel`, { credentials: "include" });
        const data = await res.json();
        setHotels(Array.isArray(data.data) ? data.data : []);
      } catch (error) {
        console.error("Error fetching hotel bookings:", error);
      }
    };

    fetchCabs();
    fetchHotels();
  }, [userId]);

  const handleCancelHotelBooking = async (booking) => {
    const confirmed = await showConfirm({
      title: "Cancel hotel booking?",
      text: `Cancel your stay at ${booking.hotel?.name || "this hotel"}?`,
      confirmButtonText: "Yes, cancel",
    });
    if (!confirmed) return;

    try {
      const res = await fetch(`${BASE_URL}/api/booking/cancel`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: booking._id }),
      });
      if (!res.ok) throw new Error("Failed to cancel booking");
      setHotels((prev) =>
        prev.map((b) => (b._id === booking._id ? { ...b, bookingStatus: "Cancelled" } : b))
      );
      setSelectedHotelBooking(null);
      setNotifications((prev) => [
        { id: Date.now(), message: "Hotel booking cancelled successfully", type: "success", createdAt: new Date() },
        ...prev,
      ]);
      showSuccess("Cancelled", "Your hotel booking has been cancelled.");
    } catch (error) {
      showError("Error", error.message || "Could not cancel booking.");
    }
  };

  const handleCabPayment = async (bookingId, price, from, to) => {
    try {
      if (!window.Razorpay) {
        showError("Payment unavailable", "Razorpay checkout failed to load.");
        return;
      }
      const orderResponse = await axios.post(`${BASE_URL}/create-order`, {
        amount: price * 100,
      });
      if (!orderResponse.data.success) throw new Error("Order creation failed");

      const options = {
        key: "rzp_test_Y8cefy5g53d5Se",
        amount: orderResponse.data.order.amount,
        currency: "INR",
        order_id: orderResponse.data.order.id,
        name: "TripNest",
        description: `Cab ride: ${from} → ${to}`,
        prefill: user,
        theme: { color: "#e11d48" },
        handler: async (response) => {
          try {
            const verification = await axios.post(`${BASE_URL}/verify-payment`, response);
            if (verification.data.success) {
              await axios.patch(`${BASE_URL}/update-payment-status/${bookingId}`).catch(() => {});
              await fetch(`${BASE_URL}/api/Rv/booking/paidbooking/${bookingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ payment_status: "paid" }),
              });
              setCabs((prev) =>
                prev.map((c) => (c._id === bookingId ? { ...c, payment_status: "paid" } : c))
              );
              showSuccess("Payment Successful", "Your cab booking is paid.");
            }
          } catch {
            showError("Verification failed", "Please contact TripNest support.");
          }
        },
      };
      new window.Razorpay(options).open();
    } catch (err) {
      showError("Payment Failed", err.message || "Please try again.");
    }
  };

  const tabs = [
    { id: "hotels", label: "Hotels", icon: Hotel, count: hotels.length },
    { id: "flights", label: "Flights", icon: Plane, count: flights.length },
    { id: "cabs", label: "Cabs", icon: Car, count: cabs.length },
  ];

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header & Profile Summary */}
        <PageHeader
          badge="Traveler Workspace"
          title={`Welcome back, ${user.name}`}
          subtitle={user.email || "Manage all your TripNest reservations in one place."}
          action={
            <button onClick={() => setShowEditModal(true)} className="tn-btn-secondary text-sm">
              <Edit3 className="w-4 h-4 text-rose-500" />
              <span>Edit Profile</span>
            </button>
          }
        />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={Hotel} label="Hotel Bookings" value={hotels.length} color="rose" />
          <StatCard icon={Plane} label="Flight Bookings" value={flights.length} color="sky" />
          <StatCard icon={Car} label="Cab Rides" value={cabs.length} color="emerald" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bookings Column */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 w-fit">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hotels Tab */}
            {activeTab === "hotels" &&
              (hotels.length === 0 ? (
                <EmptyState
                  icon={Hotel}
                  title="No hotel bookings yet"
                  description="Find your next curated stay on TripNest."
                  action={
                    <button onClick={() => navigate("/booking/hotel")} className="tn-btn-primary text-sm">
                      Explore Hotels
                    </button>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {hotels.map((b) => (
                    <div key={b._id} className="tn-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {b.hotel?.name || "Hotel Stay"}
                          </h3>
                          <StatusBadge status={b.bookingStatus} />
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <CalendarDays className="w-3.5 h-3.5 text-rose-500" />
                          {b.bookingStartDate ? new Date(b.bookingStartDate).toLocaleDateString() : "—"} →{" "}
                          {b.bookingEndDate ? new Date(b.bookingEndDate).toLocaleDateString() : "—"}
                        </p>
                        <p className="text-sm font-bold text-rose-600 dark:text-rose-400">
                          ₹{b.totalAmount || 0}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedHotelBooking(b)}
                          className="tn-btn-secondary text-xs py-2 px-4"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

            {/* Flights Tab */}
            {activeTab === "flights" &&
              (flights.length === 0 ? (
                <EmptyState
                  icon={Plane}
                  title="No flight bookings yet"
                  description="Compare schedules and book your next flight."
                  action={
                    <button onClick={() => navigate("/booking/flight")} className="tn-btn-primary text-sm">
                      Search Flights
                    </button>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {flights.map((f, idx) => (
                    <div key={f._id || idx} className="tn-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {f.airline || f.flight_id?.airline || "Flight"}{" "}
                            <span className="font-mono text-xs text-slate-500">
                              {f.flight_number || f.flight_id?.flight_number || ""}
                            </span>
                          </h3>
                          <StatusBadge status={f.booking_status || f.status || "Confirmed"} />
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-rose-500" />
                          {f.from || f.schedule_id?.departure?.city || "Origin"} →{" "}
                          {f.to || f.schedule_id?.arrival?.city || "Destination"}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <CalendarDays className="w-3.5 h-3.5" />
                          {f.date ? new Date(f.date).toLocaleDateString() : "Scheduled"}
                          {f.class && ` • ${f.class}`}
                        </p>
                      </div>
                      <p className="text-lg font-extrabold text-rose-600 dark:text-rose-400">
                        ₹{f.price || f.totalAmount || 0}
                      </p>
                    </div>
                  ))}
                </div>
              ))}

            {/* Cabs Tab */}
            {activeTab === "cabs" &&
              (cabs.length === 0 ? (
                <EmptyState
                  icon={Car}
                  title="No cab rides yet"
                  description="Book a verified cab for your city or airport transfer."
                  action={
                    <button onClick={() => navigate("/booking/cab")} className="tn-btn-primary text-sm">
                      Browse Cabs
                    </button>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {cabs.map((c) => (
                    <div key={c._id} className="tn-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {c.vehicle_id?.vehicle_type || "Cab Ride"}
                          </h3>
                          <StatusBadge status={c.status || "Pending"} />
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-rose-500" />
                          {c.source_location?.address || c.from} → {c.destination_location?.address || c.to}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {c.pickup_time ? new Date(c.pickup_time).toLocaleString() : "Scheduled"}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {c.fare && (
                          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                            ₹{c.fare}
                          </span>
                        )}
                        {c.status === "completed" && c.payment_status !== "paid" && (
                          <button
                            onClick={() =>
                              handleCabPayment(
                                c._id,
                                c.fare || 500,
                                c.source_location?.address || "Origin",
                                c.destination_location?.address || "Destination"
                              )
                            }
                            className="tn-btn-primary text-xs py-2 px-4"
                          >
                            Pay Now
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
          </div>

          {/* Right Sidebar: Notifications & Recent Payments */}
          <div className="lg:col-span-4 space-y-6">
            <div className="tn-card p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-rose-500" /> Notifications
              </h2>
              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <p className="font-medium text-slate-800 dark:text-slate-200">{n.message}</p>
                    <p className="text-slate-400 mt-1">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="tn-card p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-rose-500" /> Recent Payments
              </h2>
              <div className="space-y-2.5">
                {transactions.map((t) => (
                  <div
                    key={t.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      {t.status === "Paid" ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : t.status === "Failed" ? (
                        <XCircle className="w-4 h-4 text-rose-500" />
                      ) : (
                        <Clock className="w-4 h-4 text-amber-500" />
                      )}
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">₹{t.amount}</p>
                        <p className="text-slate-500">{t.method}</p>
                      </div>
                    </div>
                    <StatusBadge status={t.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <User className="w-5 h-5 text-rose-500" /> Edit Profile
              </h3>
              <button onClick={() => setShowEditModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="tn-label">Name</label>
                <input
                  type="text"
                  value={editedUser.name}
                  onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                  className="tn-input"
                />
              </div>
              <div>
                <label className="tn-label">Email</label>
                <input
                  type="email"
                  value={editedUser.email}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  className="tn-input"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setShowEditModal(false)} className="tn-btn-secondary text-sm">Cancel</button>
                <button
                  onClick={() => {
                    setUser(editedUser);
                    setShowEditModal(false);
                    showSuccess("Saved", "Profile updated.");
                  }}
                  className="tn-btn-primary text-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hotel Booking Modal */}
      {selectedHotelBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Hotel Booking Details
              </h3>
              <button onClick={() => setSelectedHotelBooking(null)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="text-slate-500">Hotel:</span> <strong>{selectedHotelBooking.hotel?.name}</strong></p>
              <p><span className="text-slate-500">Room:</span> {selectedHotelBooking.room?.room_type || "Standard"}</p>
              <p><span className="text-slate-500">Total:</span> <strong className="text-rose-600 dark:text-rose-400">₹{selectedHotelBooking.totalAmount}</strong></p>
              <div className="pt-1"><StatusBadge status={selectedHotelBooking.bookingStatus} /></div>
            </div>
            <div className="flex gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              {String(selectedHotelBooking.bookingStatus).toLowerCase() !== "cancelled" && (
                <button
                  onClick={() => handleCancelHotelBooking(selectedHotelBooking)}
                  className="tn-btn-primary flex-1 text-sm"
                >
                  Cancel Booking
                </button>
              )}
              <button onClick={() => setSelectedHotelBooking(null)} className="tn-btn-secondary flex-1 text-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
