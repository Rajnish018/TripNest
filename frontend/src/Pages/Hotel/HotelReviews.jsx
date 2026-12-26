import React, { useState } from "react";
import { Plus, Trash2, CheckCircle2, BedDouble, MapPin, CalendarDays, User, Mail, CreditCard } from "lucide-react";
import { PageHeader } from "../../Components/ui/index.js";

export default function HotelReviewPage() {
  const [guests, setGuests] = useState([{ id: 1, name: "", email: "", age: "" }]);

  const updateGuest = (id, field, value) => {
    setGuests((prev) =>
      prev.map((guest) => (guest.id === id ? { ...guest, [field]: value } : guest))
    );
  };

  const addGuest = () => setGuests([...guests, { id: Date.now(), name: "", email: "", age: "" }]);
  const removeGuest = (id) => setGuests(guests.filter((g) => g.id !== id));

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <PageHeader
          badge="Booking Review"
          title="Review your hotel stay"
          subtitle="Verify reservation details and add guest information before checkout."
        />

        <div className="tn-card p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
            <BedDouble className="w-5 h-5 text-rose-500" /> Stay Summary
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            {[
              ["Hotel Name", "The Grand Mumbai", MapPin],
              ["Location", "Mumbai Central", MapPin],
              ["Check-in", "2025-02-20", CalendarDays],
              ["Check-out", "2025-02-25", CalendarDays],
              ["Room Type", "Deluxe Suite", BedDouble],
              ["Guests", `${guests.length} Guest(s)`, User],
              [
                "Status",
                <span key="s" className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> Confirmed
                </span>,
                CheckCircle2,
              ],
              ["Total Amount", "₹12,500", CreditCard],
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
              <User className="w-5 h-5 text-rose-500" /> Guest Details
            </h2>
            <button type="button" onClick={addGuest} className="tn-btn-secondary text-xs py-2 px-3">
              <Plus className="w-4 h-4" /> Add Guest
            </button>
          </div>

          {guests.map((guest, idx) => (
            <div
              key={guest.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
            >
              <div className="sm:col-span-4 relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={`Guest ${idx + 1} Full Name`}
                  value={guest.name}
                  onChange={(e) => updateGuest(guest.id, "name", e.target.value)}
                  className="tn-input pl-9 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-5 relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={guest.email}
                  onChange={(e) => updateGuest(guest.id, "email", e.target.value)}
                  className="tn-input pl-9 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <input
                  type="number"
                  placeholder="Age"
                  value={guest.age}
                  onChange={(e) => updateGuest(guest.id, "age", e.target.value)}
                  className="tn-input py-2.5 text-sm"
                />
              </div>
              {guests.length > 1 && (
                <div className="sm:col-span-1 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => removeGuest(guest.id)}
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
