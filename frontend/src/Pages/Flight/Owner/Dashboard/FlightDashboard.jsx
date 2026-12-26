import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Clock, XCircle, Plane, X } from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import { PageHeader, StatCard, StatusBadge, EmptyState } from "../../../../Components/ui/index.js";
import { showSuccess, showError } from "../../../../utils/alerts.js";

const FlightDashboard = () => {
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogType, setDialogType] = useState("");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [formData, setFormData] = useState({
    departureTime: "",
    arrivalTime: "",
    from: "",
    to: "",
  });

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/flightadmin/get-flight`,
          { headers: { Authorization: `Bearer ${Cookies.get("token")}` } }
        );
        setFlights(response.data.data || []);
      } catch (error) {
        console.error("Error fetching flights:", error);
      }
    };
    fetchFlights();
  }, []);

  const openDialog = (type, flight) => {
    setSelectedFlight(flight);
    setDialogType(type);
    if (type === "updateTime") {
      setFormData({
        departureTime: flight.departureTime || "",
        arrivalTime: flight.arrivalTime || "",
        from: flight.from || "",
        to: flight.to || "",
      });
    }
    setShowDialog(true);
  };

  const closeDialog = () => {
    setShowDialog(false);
    setSelectedFlight(null);
  };

  const deleteFlight = async () => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/delete-flight/${selectedFlight.id}`,
        { headers: { Authorization: `Bearer ${Cookies.get("token")}` } }
      );
      if (response.data.statusCode == 200) {
        setFlights((prev) => prev.filter((f) => f.id !== selectedFlight.id));
        showSuccess("Deleted", "Flight removed successfully.");
        closeDialog();
      }
    } catch {
      showError("Error", "Could not delete flight.");
    }
  };

  const cancelFlight = async () => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/cancel-flight`,
        { id: selectedFlight.id },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.statusCode == 200) {
        setFlights((prev) =>
          prev.map((f) =>
            f.id === selectedFlight.id ? { ...f, status: "Cancelled" } : f
          )
        );
        showSuccess("Cancelled", "Flight marked as cancelled.");
        closeDialog();
      }
    } catch {
      showError("Error", "Could not cancel flight.");
    }
  };

  const updateFlightTime = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/update-flight`,
        { id: selectedFlight.id, ...formData },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.statusCode == 200) {
        setFlights((prev) =>
          prev.map((f) =>
            f.id === selectedFlight.id ? { ...f, ...formData } : f
          )
        );
        showSuccess("Updated", "Flight schedule updated.");
        closeDialog();
      }
    } catch {
      showError("Error", "Could not update flight.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Airline Operations"
        title="Flight Management"
        subtitle="Manage active routes, schedules, cancellations, and flight status."
        action={
          <button onClick={() => navigate("/add-flight")} className="tn-btn-primary text-sm">
            <Plus className="w-4 h-4" />
            <span>Add New Flight</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Plane} label="Total Flights" value={flights.length} color="sky" />
        <StatCard
          icon={Clock}
          label="On-Time"
          value={flights.filter((f) => f.status === "On-Time").length}
          color="emerald"
        />
        <StatCard
          icon={XCircle}
          label="Cancelled"
          value={flights.filter((f) => f.status === "Cancelled").length}
          color="rose"
        />
      </div>

      {flights.length === 0 ? (
        <EmptyState
          icon={Plane}
          title="No flights scheduled yet"
          description="Add your first flight route to start accepting passenger bookings."
          action={
            <button onClick={() => navigate("/add-flight")} className="tn-btn-primary text-sm">
              <Plus className="w-4 h-4" /> Add Flight
            </button>
          }
        />
      ) : (
        <div className="tn-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Flight</th>
                  <th className="px-5 py-3.5 font-semibold">Number</th>
                  <th className="px-5 py-3.5 font-semibold">Route</th>
                  <th className="px-5 py-3.5 font-semibold">Departure</th>
                  <th className="px-5 py-3.5 font-semibold">Arrival</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {flights.map((flight) => (
                  <tr key={flight.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{flight.flightName}</td>
                    <td className="px-5 py-4 font-mono text-xs text-rose-600 dark:text-rose-400">{flight.flightNumber}</td>
                    <td className="px-5 py-4">{flight.from} → {flight.to}</td>
                    <td className="px-5 py-4 text-xs text-slate-500">{flight.departureDate} {flight.departureTime}</td>
                    <td className="px-5 py-4 text-xs text-slate-500">{flight.arrivalDate} {flight.arrivalTime}</td>
                    <td className="px-5 py-4"><StatusBadge status={flight.status} /></td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openDialog("updateTime", flight)}
                          disabled={flight.status === "Cancelled"}
                          title="Update Schedule"
                          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          <Clock className="w-4 h-4" />
                        </button>
                        {flight.status === "On-Time" && (
                          <button
                            onClick={() => openDialog("cancel", flight)}
                            title="Cancel Flight"
                            className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => openDialog("delete", flight)}
                          title="Delete Flight"
                          className="p-2 rounded-lg bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dialog */}
      {showDialog && selectedFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {dialogType === "delete" && "Delete Flight"}
                {dialogType === "cancel" && "Cancel Flight"}
                {dialogType === "updateTime" && "Update Schedule"}
              </h3>
              <button onClick={closeDialog} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {dialogType === "delete" && (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                  Delete flight <strong className="text-slate-900 dark:text-white">{selectedFlight.flightNumber}</strong> ({selectedFlight.from} → {selectedFlight.to})?
                </p>
                <div className="flex justify-end gap-2">
                  <button onClick={closeDialog} className="tn-btn-secondary text-sm">Cancel</button>
                  <button onClick={deleteFlight} className="tn-btn-primary text-sm">Delete</button>
                </div>
              </>
            )}

            {dialogType === "cancel" && (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  Cancel flight <strong className="text-slate-900 dark:text-white">{selectedFlight.flightNumber}</strong> ({selectedFlight.from} → {selectedFlight.to})?
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/15 rounded-xl p-3 mb-6">
                  Cancelling this flight will notify booked passengers and cannot be easily undone.
                </p>
                <div className="flex justify-end gap-2">
                  <button onClick={closeDialog} className="tn-btn-secondary text-sm">Back</button>
                  <button
                    onClick={cancelFlight}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white cursor-pointer"
                  >
                    Confirm Cancel
                  </button>
                </div>
              </>
            )}

            {dialogType === "updateTime" && (
              <form onSubmit={updateFlightTime} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="tn-label">From</label>
                    <input
                      type="text"
                      value={formData.from}
                      onChange={(e) => setFormData((p) => ({ ...p, from: e.target.value }))}
                      className="tn-input py-2 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="tn-label">To</label>
                    <input
                      type="text"
                      value={formData.to}
                      onChange={(e) => setFormData((p) => ({ ...p, to: e.target.value }))}
                      className="tn-input py-2 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="tn-label">Departure Time</label>
                    <input
                      type="text"
                      value={formData.departureTime}
                      onChange={(e) => setFormData((p) => ({ ...p, departureTime: e.target.value }))}
                      className="tn-input py-2 text-sm"
                      placeholder="10:30 AM"
                      required
                    />
                  </div>
                  <div>
                    <label className="tn-label">Arrival Time</label>
                    <input
                      type="text"
                      value={formData.arrivalTime}
                      onChange={(e) => setFormData((p) => ({ ...p, arrivalTime: e.target.value }))}
                      className="tn-input py-2 text-sm"
                      placeholder="12:45 PM"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={closeDialog} className="tn-btn-secondary text-sm">Cancel</button>
                  <button type="submit" className="tn-btn-primary text-sm">Save Changes</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightDashboard;
