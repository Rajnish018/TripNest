import React, { useEffect, useState } from "react";
import { CheckCircle2, Phone, User, MapPin, Car, ShieldCheck } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { BASE_URL } from "../../../config";

const BookingSuccess = () => {
  const navigate = useNavigate();
  const [bookingDetails, setBookingDetails] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const getuserBookings = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/Rv/booking/getuserbooking/${id}`);
        const data = await res.json();
        if (data && data.length > 0) setBookingDetails(data[0]);
      } catch (error) {
        console.error("Error fetching cab bookings:", error);
      }
    };
    getuserBookings();
  }, [id]);

  return (
    <div className="tn-page py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full tn-card overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-6 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-9 h-9 shrink-0" />
            <div>
              <h1 className="text-2xl font-extrabold">Ride Confirmed</h1>
              <p className="text-xs text-emerald-100 mt-0.5">
                Your TripNest driver is assigned and ready.
              </p>
            </div>
          </div>
          {bookingDetails?.vehicle_type && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 text-xs font-semibold">
              <Car className="w-4 h-4" />
              {bookingDetails.vehicle_type}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Driver Card */}
          <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                  Your Driver
                </p>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {bookingDetails?.Rider_id?.name || "Assigned Driver"}
                </p>
                <p className="text-xs font-mono text-slate-500">
                  {bookingDetails?.Rider_id?.vehicle_number || ""}
                </p>
              </div>
            </div>
            {bookingDetails?.Rider_id?.phone && (
              <a
                href={`tel:${bookingDetails.Rider_id.phone}`}
                className="tn-btn-secondary text-xs py-2 px-3.5 shrink-0"
              >
                <Phone className="w-4 h-4 text-rose-500" />
                <span>Call</span>
              </a>
            )}
          </div>

          {/* Route */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-rose-500" /> Trip Route
            </h2>
            <div className="flex gap-4">
              <div className="flex flex-col items-center pt-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-700 my-1" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <div className="space-y-4 flex-1 text-sm">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {bookingDetails?.source_location?.address || "Pickup point"}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pickup at {bookingDetails?.pickup_time || "Scheduled time"}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {bookingDetails?.destination_location?.address || "Destination"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button onClick={() => navigate("/")} className="tn-btn-secondary w-full">
              Back to Home
            </button>
            <button onClick={() => navigate("/userdashboard")} className="tn-btn-primary w-full">
              View My Rides
            </button>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Always verify the vehicle number before boarding.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
