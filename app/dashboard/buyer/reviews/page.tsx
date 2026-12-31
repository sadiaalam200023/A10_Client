
"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Review {
  _id: string;
  orderId: string;
  listingTitle?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const response = await fetch(`${API_URL}/api/buyer/reviews`, {
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load reviews.");
        }

        setReviews(result.data || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#393B32]">
          My Reviews
        </h1>
        <p className="mt-2 text-sm text-[#77766D]">
          View the reviews you have shared with the BecheDaw community.
        </p>
      </div>

      {loading && (
        <div className="rounded-xl border border-[#DDD5C7] bg-[#FFFDF8] p-8 text-center text-[#77766D]">
          Loading your reviews...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && reviews.length === 0 && (
        <div className="rounded-xl border border-[#DDD5C7] bg-[#FFFDF8] p-10 text-center">
          <h2 className="font-semibold text-[#393B32]">
            You havenot written any reviews yet.
          </h2>

          <p className="mt-2 text-sm text-[#77766D]">
            Once you receive an order, you can share your experience here.
          </p>
        </div>
      )}

      {!loading && !error && reviews.length > 0 && (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="rounded-xl border border-[#DDD5C7] bg-[#FFFDF8] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-[#393B32]">
                    {review.listingTitle || "Listing unavailable"}
                  </h2>

                  <p className="mt-1 text-xs text-[#77766D]">
                    Order ID: {review.orderId}
                  </p>
                </div>

                <span className="text-sm font-semibold text-[#A78335]">
                  {"★".repeat(review.rating)}
                  <span className="text-[#DDD5C7]">
                    {"★".repeat(5 - review.rating)}
                  </span>
                  <span className="ml-1 text-[#77766D]">
                    {review.rating}/5
                  </span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-[#55564D]">
                {review.comment}
              </p>

              <p className="mt-4 text-xs text-[#99958B]">
                Reviewed on{" "}
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
