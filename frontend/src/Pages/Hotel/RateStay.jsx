import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star } from "lucide-react";

export default function RateStay() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submitRating = async () => {
    try {
      setSubmitting(true);
      setError("");
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/hotel-ratings/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookingId, rating, review }),
        }
      );
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit rating");
      }
      navigate("/rating-thank-you");
    } catch (err) {
      setError(err.message || "Failed to submit rating");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="tn-page flex items-center justify-center p-4 py-16">
      <div className="w-full max-w-md tn-card p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Rate Your Stay
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Share your experience to help fellow TripNest travelers.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-7">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="p-1 transition-transform hover:scale-110 cursor-pointer"
              aria-label={`Rate ${star} star`}
            >
              <Star
                className={`w-9 h-9 transition-colors ${
                  star <= rating
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-300 dark:text-slate-600"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mb-5">
          <label htmlFor="review" className="tn-label">
            Optional Review
          </label>
          <textarea
            id="review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={4}
            placeholder="How was your room, service, and overall experience?"
            className="tn-input resize-none"
          />
        </div>

        {error && (
          <p className="mb-4 text-sm text-rose-600 dark:text-rose-400 font-medium">
            {error}
          </p>
        )}

        <button
          onClick={submitRating}
          disabled={rating === 0 || submitting}
          className="tn-btn-primary w-full py-3"
        >
          {submitting ? "Submitting..." : "Submit Rating"}
        </button>
      </div>
    </div>
  );
}
