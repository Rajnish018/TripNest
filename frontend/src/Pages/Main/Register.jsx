import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { User, Mail, Lock, Phone, Users, UserPlus, Eye, EyeOff } from "lucide-react";
import AuthShell from "../../Components/ui/AuthShell.jsx";
import { showSuccess, showError } from "../../utils/alerts.js";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const type = "customer";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !gender || !contact || !email || !password) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/register`,
        { name, gender, contact, email, type, password }
      );
      if (response.data.statusCode === 201) {
        await showSuccess(
          "Account created!",
          "Please enter the OTP sent to your email to verify.",
          1500
        );
        navigate("/otp/" + encodeURIComponent(email));
      } else {
        setError(response.data.message);
        showError("Registration failed", response.data.message);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Error occurred during registration.";
      setError(msg);
      showError("Registration failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="traveler"
      mode="register"
      title="Create your account"
      subtitle="Join TripNest to book flights, hotels, and cabs effortlessly."
      maxWidth="max-w-lg"
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="reg-name" className="tn-label">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="tn-input pl-10"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-gender" className="tn-label">
              Gender
            </label>
            <div className="relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="reg-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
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
          <label htmlFor="reg-contact" className="tn-label">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="reg-contact"
              type="tel"
              placeholder="+91 98765 43210"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="reg-email" className="tn-label">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="reg-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="tn-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="reg-password" className="tn-label">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="tn-input pl-10 pr-10"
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

        {error && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
          <UserPlus className="w-4 h-4" />
          <span>{loading ? "Creating Account..." : "Create Account"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default Register;
