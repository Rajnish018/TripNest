import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import AuthShell from "../../Components/ui/AuthShell.jsx";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <AuthShell
      role="traveler"
      showRoleSwitcher={false}
      title="Reset your password"
      subtitle="Enter your registered email address and we'll send you reset instructions."
      footer={
        <Link
          to="/login"
          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
        >
          Back to Sign In
        </Link>
      }
    >
      {submitted ? (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 p-6 text-center">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Check your inbox
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            If an account exists for <span className="font-semibold">{email}</span>, a password reset link has been sent.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fp-email" className="tn-label">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="fp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="tn-input pl-10"
                required
              />
            </div>
          </div>

          <button type="submit" className="tn-btn-primary w-full py-3">
            <Send className="w-4 h-4" />
            <span>Send Reset Link</span>
          </button>
        </form>
      )}
    </AuthShell>
  );
};

export default ForgotPassword;
