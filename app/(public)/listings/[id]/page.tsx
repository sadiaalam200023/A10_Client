


"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  FiArrowLeft,
  FiMapPin,
  FiUser,
  FiShoppingBag,
} from "react-icons/fi";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Review {
  _id?: string;
  rating: number;
  comment: string;
  createdAt: string;
  reviewerName?: string;
}

interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  images?: string[];
  category?: string;
  seller?: {
    name?: string;
    businessName?: string;
    email?: string;
  };
  status: string;
  reviews?: Review[];
  averageRating?: number;
  totalReviews?: number;
}

export default function ListingDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState("");

  // Fetch listing details and reviews
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await fetch(`${API_URL}/api/listings/${id}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load listing.");
        }

        setListing(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchListing();
  }, [id]);

  // Start Stripe Checkout
  const handleBuyNow = async () => {
    if (!listing) return;

    try {
      setBuying(true);
      setBuyError("");

      const response = await fetch(
        `${API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            listingId: listing._id,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to start checkout.");
      }

      if (!result.checkoutUrl) {
        throw new Error("Stripe checkout URL was not returned.");
      }

      window.location.href = result.checkoutUrl;
    } catch (err) {
      console.error("Checkout error:", err);

      setBuyError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

      setBuying(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#87947A]" />
      </div>
    );
  }

  // Error state
  if (error || !listing) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <h2 className="text-2xl font-bold text-[#393B32]">
          Listing not found
        </h2>

        <p className="text-[#77766D]">
          {error || "This listing is unavailable."}
        </p>

        <Link
          href="/"
          className="rounded-xl bg-[#87947A] px-6 py-3 font-semibold text-white"
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F0] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/listings"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#68775D] hover:text-[#393B32]"
        >
          <FiArrowLeft />
          Back to Listings
        </Link>

        {/* Listing Details */}
        <div className="grid gap-10 rounded-3xl bg-[#FFFDF8] p-6 shadow-sm md:grid-cols-2 md:p-10">

          {/* Listing Image */}
          <div>
            <div className="flex min-h-87.5 items-center justify-center overflow-hidden rounded-2xl bg-[#F3EEE3]">
              {listing.images && listing.images.length > 0 ? (
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="h-full max-h-125 w-full object-contain"
                />
              ) : (
                <div className="text-center text-[#A19D91]">
                  <FiShoppingBag size={60} className="mx-auto mb-3" />
                  <p>No image available</p>
                </div>
              )}
            </div>
          </div>

          {/* Listing Information */}
          <div className="flex flex-col">
            <div className="mb-4 flex flex-wrap gap-2">
              {listing.category && (
                <span className="rounded-full bg-[#E9EEDD] px-4 py-1.5 text-xs font-semibold text-[#526047]">
                  {listing.category}
                </span>
              )}

              <span className="rounded-full bg-[#F3EEE3] px-4 py-1.5 text-xs font-semibold capitalize text-[#77766D]">
                {listing.condition}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-[#393B32] sm:text-4xl">
              {listing.title}
            </h1>

            <p className="mt-4 text-3xl font-bold text-[#87947A]">
              ৳{listing.price.toLocaleString("en-BD")}
            </p>

            <div className="my-7 h-px bg-[#E9DDCC]" />

            <h2 className="mb-3 text-lg font-bold text-[#393B32]">
              Description
            </h2>

            <p className="leading-7 text-[#77766D]">
              {listing.description}
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3 text-sm text-[#77766D]">
                <FiMapPin className="text-[#87947A]" size={19} />
                {listing.location || "Location not specified"}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#77766D]">
                <FiUser className="text-[#87947A]" size={19} />
                {listing.seller?.businessName ||
                  listing.seller?.name ||
                  "Seller"}
              </div>
            </div>

            {/* Buy Now */}
            <div className="mt-auto pt-10">
              <button
                onClick={handleBuyNow}
                disabled={buying || listing.status !== "active"}
                className="w-full rounded-xl bg-[#87947A] px-6 py-4 font-bold text-white transition hover:bg-[#68775D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {buying
                  ? "Redirecting to Stripe..."
                  : listing.status !== "active"
                    ? "Unavailable"
                    : "Buy Now"}
              </button>

              {buyError && (
                <p className="mt-3 text-center text-sm text-red-600">
                  {buyError}
                </p>
              )}

              <p className="mt-3 text-center text-xs text-[#A19D91]">
                Secure checkout powered by Stripe. Price will be converted
                from BDT to USD during checkout.
              </p>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-10 rounded-3xl bg-[#FFFDF8] p-6 shadow-sm sm:p-10">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9DDCC] pb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#393B32]">
                Customer Reviews
              </h2>

              <p className="mt-2 text-sm text-[#77766D]">
                Feedback from customers who purchased this item.
              </p>
            </div>

            <div className="text-right">
              <p className="text-3xl font-bold text-[#A78335]">
                {(listing.averageRating || 0).toFixed(1)} ★
              </p>

              <p className="text-sm text-[#77766D]">
                {listing.totalReviews || 0} reviews
              </p>
            </div>
          </div>

          {!listing.reviews || listing.reviews.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-semibold text-[#393B32]">
                No reviews yet
              </p>

              <p className="mt-2 text-sm text-[#77766D]">
                Be the first to share your experience with this product.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E9DDCC]">
              {listing.reviews.map((review, index) => (
                <div
                  key={review._id || index}
                  className="py-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[#393B32]">
                        {review.reviewerName || "BecheDaw Customer"}
                      </h3>

                      <div className="mt-1 text-[#A78335]">
                        {"★".repeat(review.rating)}
                        <span className="text-[#DDD5C7]">
                          {"★".repeat(5 - review.rating)}
                        </span>
                        <span className="ml-2 text-xs text-[#77766D]">
                          {review.rating}/5
                        </span>
                      </div>
                    </div>

                    <span className="text-xs text-[#99958B]">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#55564D]">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
