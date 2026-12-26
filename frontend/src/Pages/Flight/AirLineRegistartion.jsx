import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Plane, User, Mail, Lock, Phone, Building2, Users } from "lucide-react";
import AuthShell from "../../Components/ui/AuthShell.jsx";
import { showSuccess, showError } from "../../utils/alerts.js";

const AirlineOwnerRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
    airlineName: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/register`,
        formData
      );
      if (response.data.statusCode === 201) {
        await showSuccess("Registered!", "Please verify your email with the OTP sent.", 1500);
        navigate("/flight/otp/" + encodeURIComponent(formData.email));
      } else {
        setError(response.data.message);
        showError("Registration Failed", response.data.message);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to register airline.";
      setError(msg);
      showError("Registration Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="airline"
      mode="register"
      title="Register your airline"
      subtitle="Join TripNest Aviation to publish routes and manage flight bookings."
      maxWidth="max-w-lg"
      footer={
        <>
          Already an airline partner?{" "}
          <Link
            to="/login/airline"
            className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Sign in here
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ar-name" className="tn-label">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="ar-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Captain / Manager"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="ar-gender" className="tn-label">
              Gender
            </label>
            <div className="relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="ar-gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="tn-input pl-10"
                required
              >
                <option value="" disabled>
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="ar-email" className="tn-label">
            Work Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="ar-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ops@airline.com"
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ar-mobile" className="tn-label">
              Mobile Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="ar-mobile"
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="9876543210"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="ar-password" className="tn-label">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="ar-password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="ar-airline" className="tn-label">
            Airline Name
          </label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="ar-airline"
              type="text"
              name="airlineName"
              value={formData.airlineName}
              onChange={handleChange}
              placeholder="SkyNest Airways"
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        {error && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
          <Plane className="w-4 h-4" />
          <span>{loading ? "Registering..." : "Register Airline"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default AirlineOwnerRegistration;
