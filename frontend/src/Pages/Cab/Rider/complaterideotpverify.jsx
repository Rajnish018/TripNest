import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { BASE_URL } from "../../../../config";
import AuthShell from "../../../Components/ui/AuthShell.jsx";
import OtpInputForm from "../../../Components/ui/OtpInputForm.jsx";
import { showSuccess, showError } from "../../../utils/alerts.js";

const ComplateVerified = () => {
  const { email, id } = useParams();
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
      const response = await fetch(`${BASE_URL}/api/Rv/Rider/complate-veriyfy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: parseInt(otpValue, 10) }),
      });
      const data = await response.json();
      if (data.message === "Rider verified successfully") {
        await fetch(`${BASE_URL}/api/Rv/booking/completedbooking/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "completed" }),
        });
        await showSuccess("Ride Completed!", "Trip verified and marked completed.", 1500);
        navigate("/booking/riderdashboard");
      } else {
        setError("Invalid OTP. Please ask the passenger for the correct code.");
      }
    } catch {
      setError("Error verifying OTP. Please try again.");
      showError("Verification Failed", "Could not complete ride verification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      role="rider"
      showRoleSwitcher={false}
      title="Complete Ride Verification"
      subtitle={`Enter the 4-digit drop-off OTP provided by ${email} to finalize this trip.`}
      footer={
        <Link
          to="/booking/riderdashboard"
          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
        >
          Back to Driver Dashboard
        </Link>
      }
    >
      <OtpInputForm
        onSubmit={handleSubmit}
        isLoading={loading}
        error={error}
        buttonLabel="Complete Ride"
      />
    </AuthShell>
  );
};

export default ComplateVerified;
