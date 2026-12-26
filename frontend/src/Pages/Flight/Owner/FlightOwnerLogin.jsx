import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

const FlightOwnerLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (!email || !password) {
      setErrorMessage("Both email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/login`,
        { email, password }
      );
      if (response.data.message === "Login successful") {
        Cookies.set("token", response.data.data);
        localStorage.setItem("token", response.data.data);
        await showSuccess("Welcome aboard!", "Opening your airline dashboard...", 1200);
        navigate("/airline-owner/dashboard/flights");
      }
    } catch (error) {
      const msg = error.response?.data?.message || "Invalid credentials.";
      if (msg === "User not verified") {
        navigate("/flight/otp/" + encodeURIComponent(email));
      } else {
        setErrorMessage(msg);
        showError("Login Failed", msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="airline"
      mode="login"
      title="Airline Partner Sign In"
      subtitle="Manage your flights, schedules, seat inventory, and passenger bookings."
      footer={
        <>
          New airline partner?{" "}
          <Link
            to="/register/airline"
            className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Register your airline
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="fo-email" className="tn-label">
            Airline Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="fo-email"
              type="email"
              placeholder="ops@airline.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="fo-password" className="tn-label">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="fo-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="tn-input pl-10 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {errorMessage && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-3.5 py-2.5">
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
          <LogIn className="w-4 h-4" />
          <span>{loading ? "Signing in..." : "Sign In to Airline Portal"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default FlightOwnerLogin;
