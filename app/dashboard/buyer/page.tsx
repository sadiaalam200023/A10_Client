
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface RecentOrder {
  _id: string;
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
  listingTitle?: string;
  listingImage?: string;
}

interface RecentReview {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  listingTitle?: string;
}

interface DashboardData {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: RecentOrder[];
  recentReviews: RecentReview[];
}

export default function BuyerDashboard() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(`${API_URL}/api/buyer/dashboard`, {
          method: "GET",
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load dashboard.");
        }

        setDashboard(result.data);
      } catch (err) {
        console.error("Buyer dashboard error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-[#77766D]">Loading your dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-semibold text-red-700">
          Unable to load dashboard
        </h2>
        <p className="mt-2 text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (!dashboard) return null;

  const stats = [
    {
      title: "Total Orders",
      value: dashboard.totalOrders,
      description: "Orders placed",
      icon: "📦",
    },
    {
      title: "Total Spent",
      value: `৳${dashboard.totalSpent.toLocaleString("en-BD")}`,
      description: "Successfully paid orders",
      icon: "💰",
    },
    {
      title: "Wishlist Items",
      value: dashboard.wishlistCount,
      description: "Saved listings",
      icon: "♡",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <p className="text-sm font-medium text-[#87947A]">
          MY ACCOUNT
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#393B32]">
          Buyer Dashboard
        </h1>

        <p className="mt-2 text-[#77766D]">
          Welcome to your BecheDaw dashboard. Here is an overview of your activity.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-[#DDD5C7] bg-[#FFFDF8] p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#77766D]">
                {stat.title}
              </p>

              <span className="text-2xl">{stat.icon}</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#393B32]">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-[#77766D]">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <section className="rounded-2xl border border-[#DDD5C7] bg-[#FFFDF8] p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#393B32]">
              Recent Orders
            </h2>
            <p className="mt-1 text-sm text-[#77766D]">
              Your latest purchases
            </p>
          </div>

          <Link
            href="/dashboard/buyer/orders"
            className="text-sm font-semibold text-[#87947A] hover:underline"
          >
            View All
          </Link>
        </div>

        {dashboard.recentOrders.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-3xl">🛍️</p>
            <p className="mt-3 font-medium text-[#393B32]">
              No orders yet
            </p>
            <p className="mt-1 text-sm text-[#77766D]">
              Start exploring listings to find something you love.
            </p>

            <Link
              href="/listings"
              className="mt-4 inline-block rounded-full bg-[#87947A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#727F66]"
            >
              Browse Listings
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#E9DDCC]">
            {dashboard.recentOrders.map((order) => (
              <div
                key={order._id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-semibold text-[#393B32]">
                    {order.listingTitle || "Listing unavailable"}
                  </h3>

                  <p className="mt-1 text-xs text-[#77766D]">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold text-[#393B32]">
                      ৳{order.amount.toLocaleString("en-BD")}
                    </p>
                    <p className="text-xs text-[#77766D]">
                      Payment: {order.paymentStatus}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs font-semibold capitalize text-[#55564D]">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Reviews */}
      <section className="rounded-2xl border border-[#DDD5C7] bg-[#FFFDF8] p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#393B32]">
            Recent Reviews
          </h2>

          <p className="mt-1 text-sm text-[#77766D]">
            Reviews you wrote
          </p>
        </div>

        {dashboard.recentReviews.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#77766D]">
            You havenot written any reviews yet.
          </p>
        ) : (
          <div className="divide-y divide-[#E9DDCC]">
            {dashboard.recentReviews.map((review) => (
              <div key={review._id} className="py-4">
                <h3 className="font-semibold text-[#393B32]">
                  {review.listingTitle || "Listing"}
                </h3>

                <p className="mt-1 text-sm text-[#D5A928]">
                  {"★".repeat(Math.max(0, Math.min(5, review.rating)))}
                  {"☆".repeat(5 - Math.max(0, Math.min(5, review.rating)))}
                </p>

                <p className="mt-2 text-sm text-[#77766D]">
                  {review.comment}
                </p>

                <p className="mt-2 text-xs text-[#99968C]">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
