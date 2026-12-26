import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Hotel, User, Mail, Lock, Building2, FileText } from "lucide-react";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

const HotelOwnerRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    businessName: "",
    businessRegNo: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { name, email, password, businessName, businessRegNo } = formData;
    if (!name || !email || !password || !businessName || !businessRegNo) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/hotel/owner/register`,
        formData
      );
      if (response.data.statusCode === 201) {
        await showSuccess("Registered!", "Please verify your email with the OTP sent.", 1500);
        navigate(`/verify/${encodeURIComponent(email)}`);
      } else {
        setError(response.data.message);
        showError("Registration Failed", response.data.message);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Error occurred during registration.";
      setError(msg);
      showError("Registration Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Full Name", type: "text", icon: User, placeholder: "Jane Smith" },
    { name: "email", label: "Business Email", type: "email", icon: Mail, placeholder: "owner@hotel.com" },
    { name: "password", label: "Password", type: "password", icon: Lock, placeholder: "Create a password" },
    { name: "businessName", label: "Business Name", type: "text", icon: Building2, placeholder: "Grand Nest Resorts" },
    { name: "businessRegNo", label: "Business Reg. No.", type: "text", icon: FileText, placeholder: "REG-2025-XXXX" },
  ];

  return (
    <AuthShell
      role="hotel"
      mode="register"
      title="Register your hotel"
      subtitle="List your properties and start accepting reservations on TripNest."
      maxWidth="max-w-lg"
      footer={
        <>
          Already registered?{" "}
          <Link
            to="/login/hotel"
            className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Sign in here
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.name}>
              <label htmlFor={`hor-${field.name}`} className="tn-label">
                {field.label}
              </label>
              <div className="relative">
                <Icon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id={`hor-${field.name}`}
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="tn-input pl-10"
                  required
                />
              </div>
            </div>
          );
        })}

        {error && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="tn-btn-primary w-full py-3 mt-2">
          <Hotel className="w-4 h-4" />
          <span>{loading ? "Submitting..." : "Register Hotel Partner"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default HotelOwnerRegister;
