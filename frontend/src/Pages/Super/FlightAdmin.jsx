import React, { useState } from "react";
import { Check, X, Plane } from "lucide-react";
import { PageHeader, StatCard, StatusBadge } from "../../Components/ui/index.js";
import { showConfirm } from "../../utils/alerts.js";

function FlightAdmin() {
  const [airlines, setAirlines] = useState([
    { id: "A001", name: "SkyHigh Airlines", phone: "+1-555-0101", email: "contact@skyhigh.com", status: "pending" },
    { id: "A002", name: "CloudNine Airways", phone: "+44-555-0202", email: "info@cloudnine.com", status: "pending" },
    { id: "A003", name: "Eagle Flights", phone: "+1-555-0303", email: "support@eagleflights.com", status: "pending" },
  ]);

  const updateStatus = async (id, nextStatus) => {
    const ok = await showConfirm({
      title: `${nextStatus === "accepted" ? "Approve" : "Reject"} airline?`,
      text: `This will mark airline ${id} as ${nextStatus}.`,
      confirmButtonText: nextStatus === "accepted" ? "Approve" : "Reject",
    });
    if (!ok) return;
    setAirlines((prev) => prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a)));
  };

  const pendingCount = airlines.filter((a) => a.status === "pending").length;
  const acceptedCount = airlines.filter((a) => a.status === "accepted").length;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Airline Approvals"
        title="Airline Partner Management"
        subtitle="Review, approve, or reject airline partner applications on TripNest."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Plane} label="Total Airlines" value={airlines.length} color="sky" />
        <StatCard icon={Check} label="Approved" value={acceptedCount} color="emerald" />
        <StatCard icon={X} label="Pending Review" value={pendingCount} color="amber" />
      </div>

      <div className="tn-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5 font-semibold">ID</th>
                <th className="px-5 py-3.5 font-semibold">Airline Name</th>
                <th className="px-5 py-3.5 font-semibold">Phone</th>
                <th className="px-5 py-3.5 font-semibold">Email</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {airlines.map((airline) => (
                <tr key={airline.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-slate-500">{airline.id}</td>
                  <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{airline.name}</td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{airline.phone}</td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{airline.email}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={airline.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => updateStatus(airline.id, "accepted")}
                        disabled={airline.status !== "pending"}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(airline.id, "rejected")}
                        disabled={airline.status !== "pending"}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FlightAdmin;
