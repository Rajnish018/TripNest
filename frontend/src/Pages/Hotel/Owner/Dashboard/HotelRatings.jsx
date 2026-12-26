import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, MessageSquare } from "lucide-react";
import { PageHeader, EmptyState, LoadingState } from "../../../../Components/ui/index.js";
import { showError } from "../../../../utils/alerts.js";

function HotelRatingManagement() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    const fetchRatings = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/hotel-ratings`, {
          method: "GET",
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch ratings");
        const data = await response.json();
        setRatings(data.data || []);
      } catch (err) {
        showError("Error", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, []);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const renderStars = (rating) => (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-amber-400 fill-amber-400" : "text-slate-300 dark:text-slate-600"
          }`}
        />
      ))}
    </div>
  );

  const indexOfLast = currentPage * itemsPerPage;
  const currentRatings = ratings.slice(indexOfLast - itemsPerPage, indexOfLast);
  const totalPages = Math.max(1, Math.ceil(ratings.length / itemsPerPage));

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Guest Feedback"
        title="Hotel Ratings & Reviews"
        subtitle="Monitor guest satisfaction and feedback across your properties."
        action={
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500 dark:text-slate-400">Rows:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="tn-input py-2 px-3 w-auto"
            >
              {[5, 10, 20, 50].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        }
      />

      {loading ? (
        <LoadingState label="Loading ratings..." />
      ) : ratings.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No ratings yet"
          description="Guest ratings and reviews will appear here after completed stays."
        />
      ) : (
        <>
          <div className="tn-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Hotel</th>
                    <th className="px-5 py-3.5 font-semibold">Guest</th>
                    <th className="px-5 py-3.5 font-semibold">Rating</th>
                    <th className="px-5 py-3.5 font-semibold">Feedback</th>
                    <th className="px-5 py-3.5 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {currentRatings.map((rating) => (
                    <tr key={rating._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                        {rating.hotel?.name || "N/A"}
                      </td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-400">
                        {rating.user?.email || "Anonymous"}
                      </td>
                      <td className="px-5 py-4">{renderStars(rating.rating)}</td>
                      <td className="px-5 py-4 text-slate-700 dark:text-slate-300 max-w-md">
                        {rating.review || "No written review"}
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                        {formatDate(rating.createdAt)}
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
    </div>
  );
}

export default HotelRatingManagement;
