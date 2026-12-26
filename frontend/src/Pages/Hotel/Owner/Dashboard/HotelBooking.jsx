import React, { useState, useEffect } from "react";
import { Eye, ChevronLeft, ChevronRight, Check, X, CalendarDays } from "lucide-react";
import { PageHeader, StatusBadge, EmptyState, LoadingState } from "../../../../Components/ui/index.js";
import { showSuccess, showError } from "../../../../utils/alerts.js";

function HotelBookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(null);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchBookings = async () => {
    setLoading(true);
    try {
      let url = `${import.meta.env.VITE_API_URL}/api/booking/get-hotel-bookings`;
      if (statusFilter !== "all") url += `?status=${statusFilter}`;
      const response = await fetch(url, { method: "GET", credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch bookings");
      const data = await response.json();
      setBookings(data.data || []);
    } catch (err) {
      showError("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const formatDate = (d) =>
    new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

  const formatDateTime = (d) =>
    new Date(d).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleUpdateStatus = async (newStatus) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/booking/update-status`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: currentBooking._id, status: newStatus }),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to update status");
      }
      await fetchBookings();
      setShowModal(null);
      showSuccess("Updated", `Booking marked as ${newStatus}.`);
    } catch (err) {
      showError("Error", err.message);
    }
  };

  const indexOfLast = currentPage * itemsPerPage;
  const currentBookings = bookings.slice(indexOfLast - itemsPerPage, indexOfLast);
  const totalPages = Math.max(1, Math.ceil(bookings.length / itemsPerPage));

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Reservations"
        title="Hotel Bookings"
        subtitle="Review guest reservations, check-in schedules, and booking statuses."
        action={
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="tn-input py-2 px-3 w-auto"
            >
              <option value="all">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="tn-input py-2 px-3 w-auto"
            >
              {[5, 10, 20, 50].map((n) => (
                <option key={n} value={n}>{n} / page</option>
              ))}
            </select>
          </div>
        }
      />

      {loading ? (
        <LoadingState label="Loading bookings..." />
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No bookings found"
          description={
            statusFilter === "all"
              ? "Guest reservations will appear here once booked."
              : `No ${statusFilter} bookings found.`
          }
        />
      ) : (
        <>
          <div className="tn-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Booking ID</th>
                    <th className="px-5 py-3.5 font-semibold">Hotel &amp; Room</th>
                    <th className="px-5 py-3.5 font-semibold">Dates</th>
                    <th className="px-5 py-3.5 font-semibold">Guests</th>
                    <th className="px-5 py-3.5 font-semibold">Amount</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {currentBookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-5 py-4">
                        <p className="font-mono font-semibold text-slate-900 dark:text-white">
                          #{booking._id.slice(-6)}
                        </p>
                        <p className="text-xs text-slate-500">{formatDateTime(booking.createdAt)}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900 dark:text-white">{booking.hotel?.name || "N/A"}</p>
                        <p className="text-xs text-slate-500">{booking.room?.room_type || "N/A"}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-600 dark:text-slate-300">
                        {formatDate(booking.bookingStartDate)} → {formatDate(booking.bookingEndDate)}
                      </td>
                      <td className="px-5 py-4">{booking.personDetails?.length || 0}</td>
                      <td className="px-5 py-4 font-semibold">₹{booking.totalAmount?.toFixed(2) || "0.00"}</td>
                      <td className="px-5 py-4"><StatusBadge status={booking.bookingStatus} /></td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => {
                            setCurrentBooking(booking);
                            setShowModal("view");
                          }}
                          className="tn-btn-secondary text-xs py-1.5 px-3"
                        >
                          <Eye className="w-3.5 h-3.5" /> View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="tn-btn-secondary p-2 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium px-3 text-slate-600 dark:text-slate-400">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="tn-btn-secondary p-2 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}

      {/* Modal */}
      {showModal === "view" && currentBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Booking #{currentBooking._id.slice(-6)}
              </h2>
              <button onClick={() => setShowModal(null)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">Hotel</p>
                <p className="font-semibold">{currentBooking.hotel?.name || "N/A"}</p>
                <p className="text-xs text-slate-500">{currentBooking.room?.room_type}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Status</p>
                <div className="mt-1"><StatusBadge status={currentBooking.bookingStatus} /></div>
              </div>
              <div>
                <p className="text-xs text-slate-500">Check-in</p>
                <p className="font-semibold">{formatDate(currentBooking.bookingStartDate)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Check-out</p>
                <p className="font-semibold">{formatDate(currentBooking.bookingEndDate)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Amount</p>
                <p className="font-bold text-rose-600 dark:text-rose-400">
                  ₹{currentBooking.totalAmount?.toFixed(2) || "0.00"}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Payment</p>
                <div className="mt-1"><StatusBadge status={currentBooking.paymentStatus} /></div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Guests</p>
              <div className="space-y-2">
                {currentBooking.personDetails?.map((person, index) => (
                  <div key={index} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm">
                    <p className="font-semibold">{person.name}</p>
                    <p className="text-xs text-slate-500">Age: {person.age} • Aadhar: {person.aadhar}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              {currentBooking.bookingStatus === "confirmed" && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleUpdateStatus("completed")}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4" /> Complete
                  </button>
                  <button
                    onClick={() => handleUpdateStatus("cancelled")}
                    className="tn-btn-primary text-sm py-2.5"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              )}
              <button onClick={() => setShowModal(null)} className="tn-btn-secondary w-full text-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HotelBookingManagement;
