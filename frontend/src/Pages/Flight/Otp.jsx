import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import AuthShell from "../../Components/ui/AuthShell.jsx";
import OtpInputForm from "../../Components/ui/OtpInputForm.jsx";
import { showSuccess, showError } from "../../utils/alerts.js";

const FLightOtpPage = () => {
  const navigate = useNavigate();
  const { email } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (otpValue) => {
    setError("");
    if (otpValue.length !== 4) {
      setError("Please enter a 4-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/flightadmin/otp-verify`,
        { email, otp: parseInt(otpValue, 10) },
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.data.message === "User verified successfully") {
        Cookies.set("token", response.data.data);
        localStorage.setItem("token", response.data.data);
        await showSuccess(
          "OTP Verified!",
          "Your airline partner account is awaiting admin approval.",
          2000
        );
        navigate("/");
      } else {
        setError(response.data.message);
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
      role="airline"
      showRoleSwitcher={false}
      title="Verify Airline Email"
      subtitle={`Enter the 4-digit OTP sent to ${email}.`}
      footer={
        <Link
          to="/login/airline"
          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
        >
          Back to Airline Login
        </Link>
      }
    >
      <OtpInputForm
        onSubmit={handleSubmit}
        isLoading={loading}
        error={error}
        buttonLabel="Verify OTP"
      />
    </AuthShell>
  );
};

export default FLightOtpPage;
