import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../../../config";
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  CheckCheck,
  Plus,
  Car,
  Users,
  IndianRupee,
  Calendar,
  Tag,
  Trash2,
  X,
  Edit,
  MapPin,
} from "lucide-react";
import { PageHeader, StatCard, EmptyState } from "../../../Components/ui/index.js";
import { showConfirm, showSuccess, showError } from "../../../utils/alerts.js";

const RiderDashboard = () => {
  const navigate = useNavigate();
  const [riderId, setRiderId] = useState(null);
  const [riderName, setRiderName] = useState("Driver");
  const [vehicles, setVehicles] = useState([]);
  const [requestBookings, setRequestBookings] = useState([]);
  const [confirmedBookings, setConfirmedBookings] = useState([]);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isUpdateFormVisible, setIsUpdateFormVisible] = useState(false);
  const [currentVehicle, setCurrentVehicle] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("ridertoken");
    if (!token) {
      navigate("/booking/riderlogin");
      return;
    }
    try {
      const decoded = jwtDecode(token);
      setRiderId(decoded.id);
    } catch (error) {
      console.error("Error decoding token:", error);
    }
  }, [navigate]);

  useEffect(() => {
    if (riderId) {
      getVehicles();
      getAllRiderRequests();
      getRider();
    }
  }, [riderId]);

  const getVehicles = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/Rv/vehicle/getvehiclebyriderid/${riderId}`);
      const data = await res.json();
      setVehicles(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    }
  };

  const getAllRiderRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/Rv/booking/getbooking/${riderId}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setRequestBookings(data.filter((b) => b.status === "pending"));
        setConfirmedBookings(data.filter((b) => b.status === "accepted" && b.user_id !== null));
        setCompletedBookings(data.filter((b) => b.status === "completed"));
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRider = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/Rv/Rider/getRider/${riderId}`);
      const data = await res.json();
      if (data?.name) setRiderName(data.name);
    } catch (error) {
      console.error("Error fetching rider:", error);
    }
  };

  const handleAccept = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/Rv/booking/acceptbooking/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "confirmed" }),
      });
      if (!res.ok) throw new Error("Failed to accept booking");
      const accepted = requestBookings.find((b) => b._id === id);
      if (accepted) {
        setRequestBookings((prev) => prev.filter((b) => b._id !== id));
        setConfirmedBookings((prev) => [...prev, { ...accepted, status: "accepted" }]);
      }
      showSuccess("Accepted", "Ride added to your active queue.");
    } catch {
      showError("Error", "Could not accept ride.");
    }
  };

  const handleReject = async (id) => {
    try {
      await fetch(`${BASE_URL}/api/Rv/booking/rejectbooking/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "rejected" }),
      });
      setRequestBookings((prev) => prev.filter((b) => b._id !== id));
    } catch {
      showError("Error", "Could not reject ride.");
    }
  };

  const deleteVehicle = async (id) => {
    const confirmed = await showConfirm({
      title: "Remove vehicle?",
      text: "This vehicle will no longer appear for passenger bookings.",
      confirmButtonText: "Remove",
    });
    if (!confirmed) return;
    try {
      await fetch(`${BASE_URL}/api/Rv/vehicle/delatevehicle/${id}`, { method: "DELETE" });
      setVehicles((prev) => prev.filter((v) => v._id !== id));
      showSuccess("Removed", "Vehicle deleted successfully.");
    } catch {
      showError("Error", "Could not delete vehicle.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedData = {
      vehicle_number: currentVehicle.vehicle_number,
      seating_capacity: e.target.seating_capacity.value,
      perKm_price: e.target.perKm_price.value,
      vehicle_type: e.target.vehicle_type.value,
      vehicle_model: e.target.vehicle_model.value,
    };
    try {
      await fetch(`${BASE_URL}/api/Rv/vehicle/updatevehicle/${currentVehicle._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      setIsUpdateFormVisible(false);
      getVehicles();
      showSuccess("Updated", "Vehicle details updated.");
    } catch {
      showError("Error", "Could not update vehicle.");
    }
  };

  const renderRideColumn = (title, icon, colorClass, items, emptyText, renderActions) => {
    const Icon = icon;
    return (
      <div className="tn-card p-5 flex flex-col">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colorClass}`}>
            <Icon className="w-4 h-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{title}</h2>
          <span className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {items.length}
          </span>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
            {emptyText}
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((booking) => (
              <div
                key={booking._id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5"
              >
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {booking.user_id?.name || "Passenger"}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    {booking.source_location?.address} → {booking.destination_location?.address}
                  </span>
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(booking.pickup_time).toLocaleString()}
                </p>
                {renderActions && renderActions(booking)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <PageHeader
          badge="Driver Hub"
          title={`Welcome back, ${riderName}`}
          subtitle="Manage incoming ride requests, complete trips with OTP, and maintain your fleet."
          action={
            <button onClick={() => navigate("/booking/addingcab")} className="tn-btn-primary text-sm">
              <Plus className="w-4 h-4" />
              <span>Add Vehicle</span>
            </button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={Clock} label="Pending Requests" value={requestBookings.length} color="amber" />
          <StatCard icon={CheckCircle2} label="Active Rides" value={confirmedBookings.length} color="emerald" />
          <StatCard icon={CheckCheck} label="Completed Rides" value={completedBookings.length} color="sky" />
        </div>

        {/* Ride Queues */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {renderRideColumn(
            "Booking Requests",
            Clock,
            "bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
            requestBookings,
            "No pending ride requests",
            (booking) => (
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleAccept(booking._id)}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleReject(booking._id)}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white cursor-pointer"
                >
                  Reject
                </button>
              </div>
            )
          )}

          {renderRideColumn(
            "Confirmed Rides",
            CheckCircle2,
            "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
            confirmedBookings,
            "No active rides",
            (booking) => (
              <div className="pt-2">
                <button
                  onClick={() => navigate(`/complaterider/${booking.user_id?.email}/${booking._id}`)}
                  className="tn-btn-primary w-full py-2 text-xs"
                >
                  Verify OTP &amp; Complete
                </button>
              </div>
            )
          )}

          {renderRideColumn(
            "Completed Rides",
            CheckCheck,
            "bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400",
            completedBookings,
            "No completed rides yet"
          )}
        </div>

        {/* Vehicles */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Car className="w-5 h-5 text-rose-500" />
              Your Vehicles ({vehicles.length})
            </h2>
          </div>

          {vehicles.length === 0 ? (
            <EmptyState
              icon={Car}
              title="No vehicles listed yet"
              description="Add your first vehicle to start receiving ride requests."
              action={
                <button onClick={() => navigate("/booking/addingcab")} className="tn-btn-primary text-sm">
                  <Plus className="w-4 h-4" /> Add Vehicle
                </button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map((vehicle) => (
                <div key={vehicle._id} className="tn-card overflow-hidden flex flex-col">
                  <div className="h-44 bg-slate-200 dark:bg-slate-800">
                    <img
                      src={
                        vehicle.vehicle_image
                          ? `${BASE_URL}/${vehicle.vehicle_image.replace(/\\/g, "/")}`
                          : "https://cdn.pixabay.com/photo/2017/01/20/00/30/taxi-1999478_960_720.jpg"
                      }
                      alt={vehicle.vehicle_number}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold font-mono text-slate-900 dark:text-white mb-3">
                      {vehicle.vehicle_number}
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600 dark:text-slate-400 mb-5">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-rose-500" />
                        {vehicle.seating_capacity} Seats
                      </span>
                      <span className="flex items-center gap-1.5">
                        <IndianRupee className="w-3.5 h-3.5 text-rose-500" />
                        {vehicle.perKm_price}/km
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-rose-500" />
                        {vehicle.vehicle_type}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-rose-500" />
                        {vehicle.vehicle_model}
                      </span>
                    </div>
                    <div className="mt-auto flex gap-2">
                      <button
                        onClick={() => {
                          setCurrentVehicle(vehicle);
                          setIsUpdateFormVisible(true);
                        }}
                        className="tn-btn-secondary flex-1 py-2 text-xs"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => deleteVehicle(vehicle._id)}
                        className="flex-1 py-2 rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Update Vehicle Modal */}
      <AnimatePresence>
        {isUpdateFormVisible && currentVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="tn-card w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Update Vehicle</h2>
                <button
                  onClick={() => setIsUpdateFormVisible(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleUpdate} className="space-y-4">
                {[
                  { name: "vehicle_number", label: "Vehicle Number", disabled: true },
                  { name: "seating_capacity", label: "Seating Capacity", type: "number" },
                  { name: "perKm_price", label: "Price per KM (₹)", type: "number" },
                  { name: "vehicle_type", label: "Vehicle Type" },
                  { name: "vehicle_model", label: "Vehicle Model" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="tn-label">{field.label}</label>
                    <input
                      type={field.type || "text"}
                      name={field.name}
                      defaultValue={currentVehicle[field.name]}
                      disabled={field.disabled}
                      className="tn-input disabled:opacity-60"
                    />
                  </div>
                ))}
                <button type="submit" className="tn-btn-primary w-full py-2.5">
                  Save Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RiderDashboard;
