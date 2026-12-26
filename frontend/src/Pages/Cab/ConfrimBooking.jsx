import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BASE_URL } from "../../../config";
import { jwtDecode } from "jwt-decode";
import { Car, MapPin, CalendarClock, ArrowLeft } from "lucide-react";
import { showSuccess, showError } from "../../utils/alerts.js";

const ConfirmBookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    from: "",
    to: "",
    pickupTime: "",
  });
  const [vehicleDetails, setVehicleDetails] = useState({
    rider_id: "",
    perKm_price: 0,
    vehicle_type: "",
  });
  const [userDetails, setUserDetails] = useState({
    id: "",
    name: "",
    email: "",
    contact: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login", { state: { from: `/booking/confirmbooking/${id}` } });
          return;
        }
        const decoded = jwtDecode(token);
        setUserDetails({
          id: decoded.user._id,
          name: decoded.user.name,
          email: decoded.user.email,
          contact: decoded.user.contact,
        });

        const response = await fetch(`${BASE_URL}/api/Rv/vehicle/getvehicle/${id}`);
        if (!response.ok) throw new Error("Failed to fetch vehicle details");
        const data = await response.json();
        setVehicleDetails({
          rider_id: data.Rider_id,
          perKm_price: data.perKm_price,
          vehicle_type: data.vehicle_type,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load vehicle details.");
      }
    };
    init();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.from || !formData.to || !formData.pickupTime) {
      setError("Please fill in pickup time, origin, and destination.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const bookingResponse = await fetch(
        `${BASE_URL}/api/Rv/booking/createbooking`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            vehicalid: id,
            rider_id: vehicleDetails.rider_id,
            userId: userDetails.id,
          }),
        }
      );
      if (!bookingResponse.ok) throw new Error("Booking creation failed");
      await showSuccess("Ride Requested!", "Your cab booking has been submitted.", 1600);
      navigate("/userdashboard");
    } catch (err) {
      setError(err.message || "Booking processing failed");
      showError("Booking Failed", err.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="tn-page py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-lg">
        <button onClick={() => navigate(-1)} className="tn-btn-ghost mb-4 text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cabs</span>
        </button>

        <div className="tn-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Confirm Your Ride
              </h1>
              {vehicleDetails.vehicle_type && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {vehicleDetails.vehicle_type} • ₹{vehicleDetails.perKm_price}/km
                </p>
              )}
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-sm text-rose-600 dark:text-rose-400 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="tn-label">Pickup Time</label>
              <div className="relative">
                <CalendarClock className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="datetime-local"
                  name="pickupTime"
                  className="tn-input pl-10"
                  value={formData.pickupTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="tn-label">Pickup Location</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="from"
                  className="tn-input pl-10"
                  placeholder="Enter pickup address"
                  value={formData.from}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="tn-label">Destination</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="to"
                  className="tn-input pl-10"
                  placeholder="Enter drop-off destination"
                  value={formData.to}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
              <Car className="w-4 h-4" />
              <span>{loading ? "Processing..." : "Confirm Cab Booking"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfirmBookingPage;
