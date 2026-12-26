import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { BASE_URL } from "../../../../config";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import OtpInputForm from "../../../Components/ui/OtpInputForm.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

const OtpVerified = () => {
  const { email } = useParams();
  const navigate = useNavigate();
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
      const response = await fetch(`${BASE_URL}/api/Rv/Rider/otp-veriyfy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: parseInt(otpValue, 10) }),
      });
      const data = await response.json();
      if (data.message === "Rider verified successfully") {
        await showSuccess("Verified!", "Your driver account is ready. Please sign in.", 1500);
        navigate("/booking/riderlogin");
      } else {
        setError(data.message || "Verification failed.");
        showError("Verification Failed", data.message || "Invalid OTP.");
      }
    } catch {
      setError("Invalid OTP. Please try again.");
      showError("Verification Failed", "Unable to verify OTP right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="rider"
      showRoleSwitcher={false}
      title="Verify Driver Email"
      subtitle={`Enter the 4-digit code sent to ${email}.`}
      footer={
        <Link
          to="/booking/riderlogin"
          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
        >
          Back to Driver Login
        </Link>
      }
    >
      <OtpInputForm
        onSubmit={handleSubmit}
        isLoading={loading}
        error={error}
        buttonLabel="Verify Driver Account"
      />
    </AuthShell>
  );
};

export default OtpVerified;
