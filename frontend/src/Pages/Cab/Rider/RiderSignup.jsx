import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Car, User, Mail, Phone, MapPin, Lock, CreditCard } from "lucide-react";
import { BASE_URL } from "../../../../config";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

export default function RiderSignup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirm_password: "",
    licence_number: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/Rv/Rider/createRider`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      if (data) {
        await showSuccess("OTP Sent!", "Check your email to verify your driver account.", 1500);
        navigate("/otprider/" + encodeURIComponent(formData.email));
      }
    } catch (err) {
      const msg = err.message || "Registration failed. Please try again.";
      setError(msg);
      showError("Registration Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="rider"
      mode="register"
      title="Become a TripNest Driver"
      subtitle="Register your driver profile to add vehicles and accept ride requests."
      maxWidth="max-w-lg"
      footer={
        <>
          Already have a driver account?{" "}
          <Link
            to="/booking/riderlogin"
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
            <label htmlFor="rs-name" className="tn-label">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="rs-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Alex Kumar"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="rs-phone" className="tn-label">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="rs-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="rs-email" className="tn-label">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="rs-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="driver@example.com"
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="rs-address" className="tn-label">
            City / Address
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="rs-address"
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Main Street, Mumbai"
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="rs-licence" className="tn-label">
            Driving Licence Number
          </label>
          <div className="relative">
            <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="rs-licence"
              type="text"
              name="licence_number"
              value={formData.licence_number}
              onChange={handleChange}
              placeholder="MH12 20200012345"
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rs-password" className="tn-label">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="rs-password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="rs-confirm" className="tn-label">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="rs-confirm"
                type="password"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                placeholder="Confirm"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
          <Car className="w-4 h-4" />
          <span>{loading ? "Creating Account..." : "Register as Driver"}</span>
        </button>
      </form>
    </AuthShell>
  );
}
