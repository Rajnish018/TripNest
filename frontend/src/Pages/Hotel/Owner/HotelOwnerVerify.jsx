import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import OtpInputForm from "../../../Components/ui/OtpInputForm.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

const VerifyHotelOwnerOtp = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOtpSubmit = async (otpValue) => {
    setError("");
    if (otpValue.length !== 4) {
      setError("Please enter a 4-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/hotel/owner/verify-otp`,
        { email, otp: parseInt(otpValue, 10) }
      );
      if (response.data.message === "Hotel Owner verified successfully") {
        await showSuccess(
          "Verified!",
          "Your hotel partner account is verified. Sign in after admin approval.",
          2000
        );
        navigate("/login/hotel");
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid OTP, please try again.";
      setError(msg);
      showError("Verification Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="hotel"
      showRoleSwitcher={false}
      title="Verify Hotel Partner Email"
      subtitle={`Enter the 4-digit code sent to ${email}.`}
      footer={
        <Link
          to="/login/hotel"
          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
        >
          Back to Hotel Login
        </Link>
      }
    >
      <OtpInputForm
        onSubmit={handleOtpSubmit}
        isLoading={loading}
        error={error}
        buttonLabel="Verify OTP"
      />
    </AuthShell>
  );
};

export default VerifyHotelOwnerOtp;
