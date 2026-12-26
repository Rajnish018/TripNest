import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export default function RatingThankYou() {
  return (
    <div className="tn-page flex items-center justify-center p-4 py-16">
      <div className="w-full max-w-md tn-card p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
          Thank you for your feedback!
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          Your rating has been submitted successfully and helps improve stays across TripNest.
        </p>
        <Link to="/" className="tn-btn-primary px-7 py-2.5">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
