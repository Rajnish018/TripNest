import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Car, MapPin, CalendarDays, Clock, User, PhoneCall } from "lucide-react";
import { showSuccess } from "../../utils/alerts.js";

const RequestRide = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const driverName = searchParams.get("driver") || "John Doe";
  const pickup = searchParams.get("pickup") || "Connaught Place, Delhi";
  const dropoff = searchParams.get("dropoff") || "Indira Gandhi International Airport";
  const date = searchParams.get("date") || "2025-02-20";
  const time = searchParams.get("time") || "10:00 AM";
  const price = searchParams.get("price") || "₹1,200";
  const contact = searchParams.get("contact") || "+91 9876543210";

  const handleConfirmRide = () => {
    setLoading(true);
    setTimeout(async () => {
      await showSuccess("Ride Requested!", `Request sent to ${driverName}.`, 1600);
      navigate("/userdashboard");
    }, 1000);
  };

  return (
    <div className="tn-page py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-lg tn-card p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white text-center mb-6">
          Confirm Your Ride
        </h1>

        <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{driverName}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <PhoneCall className="w-3.5 h-3.5 text-rose-500" /> {contact}
              </p>
            </div>
          </div>
          <p className="text-xl font-extrabold text-rose-600 dark:text-rose-400">{price}</p>
        </div>

        <div className="space-y-3 text-sm mb-6">
          <p className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
            <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
            <span><strong>Pickup:</strong> {pickup}</span>
          </p>
          <p className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
            <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
            <span><strong>Drop-off:</strong> {dropoff}</span>
          </p>
          <p className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
            <CalendarDays className="w-4 h-4 text-rose-500 shrink-0" />
            <span><strong>Date:</strong> {date}</span>
          </p>
          <p className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
            <Clock className="w-4 h-4 text-rose-500 shrink-0" />
            <span><strong>Time:</strong> {time}</span>
          </p>
        </div>

        <button onClick={handleConfirmRide} disabled={loading} className="tn-btn-primary w-full py-3">
          <Car className="w-4 h-4" />
          <span>{loading ? "Sending Request..." : "Confirm Ride"}</span>
        </button>
      </div>
    </div>
  );
};

export default RequestRide;
