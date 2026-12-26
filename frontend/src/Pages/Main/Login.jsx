import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import AuthShell from "../../Components/ui/AuthShell.jsx";
import { showSuccess, showError, showAlert } from "../../utils/alerts.js";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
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
        `${import.meta.env.VITE_API_URL}/api/user/login`,
        { email, password }
      );
      if (response.data.message === "Login successful") {
        Cookies.set("token", response.data.data);
        localStorage.setItem("token", response.data.data);
        await showSuccess("Welcome back!", "You have signed in to TripNest.", 1200);
        const redirectTo = location.state?.from || "/";
        navigate(redirectTo);
      }
    } catch (error) {
      const msg = error.response?.data?.message || "Invalid email or password.";
      if (msg === "User not verified") {
        await showAlert({
          icon: "info",
          title: "Account Not Verified",
          text: "Redirecting to OTP verification...",
          timer: 1400,
          showConfirmButton: false,
        });
        navigate("/otp/" + encodeURIComponent(email));
      } else {
        setErrorMessage(msg);
        showError("Sign In Failed", msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="traveler"
      mode="login"
      title="Welcome back"
      subtitle="Sign in to manage your flights, hotel stays, and cab bookings."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="tn-label">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="tn-input pl-10"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-password" className="tn-label mb-0">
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
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="tn-input pl-10 pr-10"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Toggle password visibility"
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
          <span>{loading ? "Signing in..." : "Sign In"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
