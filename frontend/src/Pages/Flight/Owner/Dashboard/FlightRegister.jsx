import React, { useState } from "react";
import axios from "axios";
import { Plane, Route, DollarSign, Clock, Briefcase, Hash } from "lucide-react";
import Cookies from "js-cookie";
import { showSuccess, showError } from "../../../../utils/alerts.js";

const FlightRegister = () => {
  const initialState = {
    flightNo: "",
    route: "",
    economy_seats: "",
    business_seats: "",
    first_class_seats: "",
    economy_price: "",
    business_price: "",
    first_class_price: "",
    departure: "",
    arrival: "",
    flight_name: "",
    status: "On-Time",
    gate_number: "",
  };
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/add-flight`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get("token")}`,
          },
        }
      );
      if (response.data.statusCode === 201) {
        showSuccess("Flight Created!", "Flight and schedule registered successfully.");
        setFormData(initialState);
      } else {
        showError("Error", response.data.message);
      }
    } catch (error) {
      console.error("Error submitting form", error);
      showError("Error", "Error registering flight.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-4xl tn-card p-6 sm:p-8">
        <div className="mb-8">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-2">
            Fleet Scheduling
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Register a Flight
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Publish a new flight schedule with cabin seat inventory and pricing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "flightNo", label: "Flight Number", icon: Hash },
              { name: "flight_name", label: "Flight Name", icon: Plane },
              { name: "route", label: "Route (Origin - Destination)", icon: Route },
              { name: "gate_number", label: "Gate Number", type: "number", icon: Briefcase },
              { name: "economy_seats", label: "Economy Seats", type: "number", icon: Plane },
              { name: "economy_price", label: "Economy Price (₹)", type: "number", icon: DollarSign },
              { name: "business_seats", label: "Business Seats", type: "number", icon: Plane },
              { name: "business_price", label: "Business Price (₹)", type: "number", icon: DollarSign },
              { name: "first_class_seats", label: "First Class Seats", type: "number", icon: Plane },
              { name: "first_class_price", label: "First Class Price (₹)", type: "number", icon: DollarSign },
            ].map(({ name, label, type = "text", icon: Icon }) => (
              <div key={name}>
                <label htmlFor={`fr-${name}`} className="tn-label">{label}</label>
                <div className="relative">
                  <Icon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id={`fr-${name}`}
                    type={type}
                    name={name}
                    placeholder={label}
                    value={formData[name]}
                    onChange={handleInputChange}
                    className="tn-input pl-10"
                    required
                  />
                </div>
              </div>
            ))}

            <div>
              <label htmlFor="fr-status" className="tn-label">Status</label>
              <select
                id="fr-status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="tn-input"
                required
              >
                <option value="On-Time">On-Time</option>
                <option value="Delayed">Delayed</option>
                <option value="Canceled">Canceled</option>
              </select>
            </div>

            <div className="hidden md:block" />

            <div>
              <label htmlFor="fr-dep" className="tn-label">Departure</label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="fr-dep"
                  type="datetime-local"
                  name="departure"
                  value={formData.departure}
                  onChange={handleInputChange}
                  className="tn-input pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="fr-arr" className="tn-label">Arrival</label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="fr-arr"
                  type="datetime-local"
                  name="arrival"
                  value={formData.arrival}
                  onChange={handleInputChange}
                  className="tn-input pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3">
            <Plane className="w-4 h-4" />
            <span>{loading ? "Registering..." : "Register Flight"}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default FlightRegister;
