import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import AuthShell from "../../Components/ui/AuthShell.jsx";
import OtpInputForm from "../../Components/ui/OtpInputForm.jsx";
import { showSuccess, showError } from "../../utils/alerts.js";

const OtpPage = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (otpValue) => {
    setError("");
    if (otpValue.length !== 4) {
      setError("Please enter the complete 4-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/verify-otp`,
        { email, otp: parseInt(otpValue, 10) },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.message === "User verified successfully") {
        Cookies.set("token", response.data.data);
        localStorage.setItem("token", response.data.data);
        await showSuccess("Verified!", "Your TripNest account is now active.", 1500);
        navigate("/");
      } else {
        setError(response.data.message);
        showError("Verification Failed", response.data.message);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid OTP. Please try again.";
      setError(msg);
      showError("Verification Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="traveler"
      showRoleSwitcher={false}
      title="Verify your email"
      subtitle={`Enter the 4-digit verification code we sent to ${email}.`}
      footer={
        <Link
          to="/login"
          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
        >
          Back to Sign In
        </Link>
      }
    >
      <OtpInputForm
        onSubmit={handleSubmit}
        isLoading={loading}
        error={error}
        buttonLabel="Verify Account"
      />
    </AuthShell>
  );
};

export default OtpPage;
