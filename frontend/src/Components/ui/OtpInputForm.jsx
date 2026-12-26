import React, { useRef, useState } from "react";
import { KeyRound } from "lucide-react";

const OtpInputForm = ({
  length = 4,
  onSubmit,
  buttonLabel = "Verify OTP",
  isLoading = false,
  error = "",
}) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const refs = useRef([]);

  const handleChange = (value, idx) => {
    const digit = value.replace(/[^0-9]/g, "").slice(-1);
    const next = [...otp];
    next[idx] = digit;
    setOtp(next);
    if (digit && idx < length - 1) {
      refs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(length).fill("");
    pasted.split("").forEach((ch, i) => {
      next[i] = ch;
    });
    setOtp(next);
    const focusIdx = Math.min(pasted.length, length - 1);
    refs.current[focusIdx]?.focus();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(otp.join(""));
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      <div className="flex justify-center gap-3" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            aria-label={`OTP digit ${index + 1}`}
            className="w-14 h-14 text-center text-2xl font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/20 outline-none transition-all"
          />
        ))}
      </div>

      {error && (
        <p className="text-sm text-center font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <button type="submit" disabled={isLoading} className="tn-btn-primary w-full py-3">
        <KeyRound className="w-4 h-4" />
        <span>{isLoading ? "Verifying..." : buttonLabel}</span>
      </button>
    </form>
  );
};

export default OtpInputForm;
