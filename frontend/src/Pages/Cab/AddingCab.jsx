import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Car, Tag, FileText, DollarSign, CreditCard, Users, Upload, ArrowLeft } from "lucide-react";
import { BASE_URL } from "../../../config";
import { jwtDecode } from "jwt-decode";
import { showSuccess, showError } from "../../utils/alerts.js";

const AddVehicle = () => {
  const navigate = useNavigate();
  const [riderId, setRiderId] = useState(null);
  const [vehicle, setVehicle] = useState({
    vehicle_type: "",
    vehicle_model: "",
    vehicle_number: "",
    perKm_price: "",
    seating_capacity: "",
    description: "",
    Rider_id: null,
    vehicle_image: null,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("ridertoken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setRiderId(decoded.id);
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (riderId) {
      setVehicle((prev) => ({ ...prev, Rider_id: riderId }));
    }
  }, [riderId]);

  const handleChange = (e) => {
    setVehicle((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setVehicle((prev) => ({ ...prev, vehicle_image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !vehicle.vehicle_type ||
      !vehicle.vehicle_model ||
      !vehicle.vehicle_number ||
      !vehicle.perKm_price ||
      !vehicle.seating_capacity
    ) {
      showError("Missing fields", "Please fill in all required vehicle details.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    Object.entries(vehicle).forEach(([key, val]) => {
      if (val !== null && val !== undefined) formData.append(key, val);
    });

    try {
      const res = await fetch(`${BASE_URL}/api/Rv/vehicle/createvehicle`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await showSuccess("Vehicle Added!", "Your vehicle is now listed for bookings.", 1500);
      navigate("/booking/riderdashboard");
    } catch (error) {
      console.error("Error:", error);
      showError("Failed", "Error adding vehicle. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="w-full max-w-xl">
        <button onClick={() => navigate("/booking/riderdashboard")} className="tn-btn-ghost mb-4 text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Driver Hub</span>
        </button>

        <div className="tn-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Add a Vehicle
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Register a new cab to start receiving trip requests.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="tn-label">Vehicle Type</label>
                <div className="relative">
                  <Car className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="vehicle_type"
                    placeholder="Sedan, SUV, Hatchback"
                    className="tn-input pl-10"
                    value={vehicle.vehicle_type}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="tn-label">Model Year / Name</label>
                <div className="relative">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="vehicle_model"
                    placeholder="e.g., 2024 Swift Dzire"
                    className="tn-input pl-10"
                    value={vehicle.vehicle_model}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <label className="tn-label">Registration No.</label>
                <div className="relative">
                  <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="vehicle_number"
                    placeholder="MH12 AB 1234"
                    className="tn-input pl-10"
                    value={vehicle.vehicle_number}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="tn-label">Price / km (₹)</label>
                <div className="relative">
                  <DollarSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    name="perKm_price"
                    placeholder="15"
                    className="tn-input pl-10"
                    value={vehicle.perKm_price}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="tn-label">Seats</label>
                <div className="relative">
                  <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    name="seating_capacity"
                    placeholder="4"
                    className="tn-input pl-10"
                    value={vehicle.seating_capacity}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="tn-label">Vehicle Photo</label>
              <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-rose-400 cursor-pointer transition-colors text-sm text-slate-600 dark:text-slate-300">
                <Upload className="w-4 h-4 text-rose-500" />
                <span>
                  {vehicle.vehicle_image ? vehicle.vehicle_image.name : "Upload vehicle image"}
                </span>
                <input
                  type="file"
                  name="vehicle_image"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  required
                />
              </label>
            </div>

            <div>
              <label className="tn-label">Description (Optional)</label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <textarea
                  name="description"
                  placeholder="AC, boot space, comfort highlights..."
                  className="tn-input pl-10 resize-none"
                  rows={3}
                  value={vehicle.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
              <Car className="w-4 h-4" />
              <span>{loading ? "Adding Vehicle..." : "Add Vehicle"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVehicle;
