import React, { useState } from "react";
import { Plus, Trash2, CheckCircle2, Clock, PlaneTakeoff, Ticket, User, Mail, Calendar, CreditCard } from "lucide-react";
import { PageHeader } from "../../Components/ui/index.js";

export default function FlightReviewPage() {
  const [passengers, setPassengers] = useState([{ id: 1, name: "", email: "", age: "" }]);

  const addPassenger = () =>
    setPassengers([...passengers, { id: Date.now(), name: "", email: "", age: "" }]);
  const removePassenger = (id) =>
    setPassengers(passengers.filter((p) => p.id !== id));

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <PageHeader
          badge="Booking Review"
          title="Review your flight"
          subtitle="Verify your itinerary and enter passenger details before payment."
        />

        <div className="tn-card p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
            <PlaneTakeoff className="w-5 h-5 text-rose-500" /> Flight Summary
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            {[
              ["Flight", "AI-202 • Air India", Ticket],
              ["Departure", "New Delhi (DEL)", Calendar],
              ["Destination", "Mumbai (BOM)", Calendar],
              ["Timing", "10:30 AM – 12:45 PM", Clock],
              ["Gate / Seat", "A12 • 15A", Ticket],
              ["Class", "Economy", User],
              [
                "Status",
                <span key="s" className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> On Time
                </span>,
                CheckCircle2,
              ],
              ["Fare", "₹5,200", CreditCard],
            ].map(([label, value, Icon]) => (
              <div key={label} className="flex items-start gap-2.5">
                <Icon className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="font-semibold text-slate-900 dark:text-white mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tn-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <User className="w-5 h-5 text-rose-500" /> Passenger Details
            </h2>
            <button type="button" onClick={addPassenger} className="tn-btn-secondary text-xs py-2 px-3">
              <Plus className="w-4 h-4" /> Add Passenger
            </button>
          </div>

          {passengers.map((passenger, idx) => (
            <div
              key={passenger.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
            >
              <div className="sm:col-span-4 relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={`Passenger ${idx + 1} Full Name`}
                  className="tn-input pl-9 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-5 relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="tn-input pl-9 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <input type="number" placeholder="Age" className="tn-input py-2.5 text-sm" />
              </div>
              {passengers.length > 1 && (
                <div className="sm:col-span-1 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => removePassenger(passenger.id)}
                    className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}

          <div className="pt-4 flex justify-end">
            <button type="button" className="tn-btn-primary px-8 py-3">
              <CreditCard className="w-4 h-4" />
              <span>Proceed to Payment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
