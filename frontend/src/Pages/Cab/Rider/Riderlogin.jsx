import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import { BASE_URL } from "../../../../config";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

const RiderLogin = () => {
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
      const res = await fetch(`${BASE_URL}/api/Rv/Rider/loginRider`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const response = await res.json();

      if (res.ok) {
        Cookies.set("ridertoken", response.token);
        localStorage.setItem("ridertoken", response.token);
        await showSuccess("Welcome back, Driver!", "Opening your driver hub...", 1200);
        navigate("/booking/riderdashboard");
      } else {
        setErrorMessage(response.message || "Login failed");
        showError("Login Failed", response.message || "Invalid credentials.");
      }
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
      showError("Login Failed", "Unable to reach the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="rider"
      mode="login"
      title="Driver Sign In"
      subtitle="Manage your vehicles, incoming ride requests, and daily earnings."
      footer={
        <>
          New driver on TripNest?{" "}
          <Link
            to="/booking/ridersignup"
            className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Create driver account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="rd-email" className="tn-label">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="rd-email"
              type="email"
              placeholder="driver@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="rd-password" className="tn-label mb-0">
              Password
            </label>
            <Link
              to="/forgetpassword"
              className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="rd-password"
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
          <span>{loading ? "Signing in..." : "Sign In to Driver Hub"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default RiderLogin;
