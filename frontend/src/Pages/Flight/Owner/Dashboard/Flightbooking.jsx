import React, { useState, useEffect, useMemo } from "react";
import { Search, Plane, BarChart2, Users, Clock, Package, X } from "lucide-react";
import Cookies from "js-cookie";
import axios from "axios";
import { PageHeader, StatCard, StatusBadge, EmptyState } from "../../../../Components/ui/index.js";

const FlightBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/flightadmin/bookings`,
          { headers: { Authorization: `Bearer ${Cookies.get("token")}` } }
        );
        setBookings(response.data.data || []);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };
    fetchBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return bookings.filter((b) => {
      const matchesTerm =
        b.flightNumber?.toLowerCase().includes(term) ||
        b.passengerName?.toLowerCase().includes(term) ||
        b.from?.toLowerCase().includes(term) ||
        b.to?.toLowerCase().includes(term) ||
        b.status?.toLowerCase().includes(term);
      const matchesStatus =
        activeFilter === "all" || b.status?.toLowerCase() === activeFilter;
      return matchesTerm && matchesStatus;
    });
  }, [bookings, searchTerm, activeFilter]);

  const flightStats = useMemo(() => {
    const map = {};
    bookings.forEach((b) => {
      if (!map[b.flightNumber]) {
        map[b.flightNumber] = {
          flightNumber: b.flightNumber,
          from: b.from,
          to: b.to,
          departureTime: b.departureTime,
          totalBookings: 0,
          totalRevenue: 0,
          confirmedBookings: 0,
          waitingBookings: 0,
        };
      }
      map[b.flightNumber].totalBookings += 1;
      map[b.flightNumber].totalRevenue += Number(b.fare || 0);
      if (b.status === "Confirmed") map[b.flightNumber].confirmedBookings += 1;
      if (b.status === "Waiting") map[b.flightNumber].waitingBookings += 1;
    });
    return Object.values(map);
  }, [bookings]);

  const totalRevenue = flightStats.reduce((sum, s) => sum + s.totalRevenue, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Airline Bookings"
        title="Passenger Bookings"
        subtitle="Track reservations, seat statuses, and revenue per flight route."
        action={
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search flight, passenger..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="tn-input pl-10 pr-9 py-2 text-sm"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Package} label="Total Bookings" value={bookings.length} color="sky" />
        <StatCard
          icon={Users}
          label="Confirmed"
          value={bookings.filter((b) => b.status === "Confirmed").length}
          color="emerald"
        />
        <StatCard
          icon={BarChart2}
          label="Total Revenue"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
          color="rose"
        />
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Bookings", icon: Package },
          { id: "confirmed", label: "Confirmed", icon: Users },
          { id: "waiting", label: "Waiting", icon: Clock },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                activeFilter === f.id
                  ? "bg-rose-600 text-white border-rose-600"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Flight Summary Table */}
      {flightStats.length > 0 && (
        <div className="tn-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <Plane className="w-4 h-4 text-rose-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Route Summary
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="px-5 py-3 font-semibold">Flight</th>
                  <th className="px-5 py-3 font-semibold">Route</th>
                  <th className="px-5 py-3 font-semibold">Departure</th>
                  <th className="px-5 py-3 font-semibold">Total</th>
                  <th className="px-5 py-3 font-semibold">Confirmed</th>
                  <th className="px-5 py-3 font-semibold">Waiting</th>
                  <th className="px-5 py-3 font-semibold">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {flightStats.map((stat) => (
                  <tr key={stat.flightNumber} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5 font-mono font-semibold text-rose-600 dark:text-rose-400">
                      {stat.flightNumber}
                    </td>
                    <td className="px-5 py-3.5">{stat.from} → {stat.to}</td>
                    <td className="px-5 py-3.5 text-slate-500">{stat.departureTime}</td>
                    <td className="px-5 py-3.5 font-semibold">{stat.totalBookings}</td>
                    <td className="px-5 py-3.5 text-emerald-600 dark:text-emerald-400 font-semibold">{stat.confirmedBookings}</td>
                    <td className="px-5 py-3.5 text-amber-600 dark:text-amber-400 font-semibold">{stat.waitingBookings}</td>
                    <td className="px-5 py-3.5 font-semibold">₹{stat.totalRevenue.toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No bookings found"
          description="Try clearing your search or status filter."
          action={
            searchTerm && (
              <button onClick={() => setSearchTerm("")} className="tn-btn-secondary text-sm">
                Clear Search
              </button>
            )
          }
        />
      ) : (
        <div className="tn-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Booking Details ({filteredBookings.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="px-5 py-3 font-semibold">Booking ID</th>
                  <th className="px-5 py-3 font-semibold">Flight</th>
                  <th className="px-5 py-3 font-semibold">Passenger</th>
                  <th className="px-5 py-3 font-semibold">Route</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Seat</th>
                  <th className="px-5 py-3 font-semibold">Fare</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                      BK-{String(b.id).padStart(4, "0")}
                    </td>
                    <td className="px-5 py-3.5 font-mono font-semibold text-rose-600 dark:text-rose-400">
                      {b.flightNumber}
                    </td>
                    <td className="px-5 py-3.5 font-medium">{b.passengerName}</td>
                    <td className="px-5 py-3.5">{b.from} → {b.to}</td>
                    <td className="px-5 py-3.5 text-slate-500">
                      {new Date(b.bookingDate).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5 font-mono">{b.seatNumber}</td>
                    <td className="px-5 py-3.5 font-semibold">₹{Number(b.fare).toLocaleString("en-IN")}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightBooking;
