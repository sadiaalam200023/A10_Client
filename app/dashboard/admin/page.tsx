"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface DashboardData {
  statistics: {
    totalUsers: number;
    totalSellers: number;
    approvedSellers: number;
    pendingSellers: number;
    totalListings: number;
    listings: {
      active: number;
      pending: number;
      sold: number;
    };
    totalOrders: number;
    totalRevenue: number;
  };
  monthlyTrends: {
    month: string;
    listings: number;
    orders: number;
  }[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/dashboard`, {
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load dashboard.");
        }

        setData(result);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-[#77766D]">
        Loading dashboard...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-lg bg-red-50 p-5 text-red-600">
        {error || "Unable to load dashboard."}
      </div>
    );
  }

  const stats = data.statistics;

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
    },
    {
      title: "Total Sellers",
      value: stats.totalSellers,
      icon: "🏪",
      detail: `${stats.approvedSellers} approved · ${stats.pendingSellers} pending`,
    },
    {
      title: "Total Listings",
      value: stats.totalListings,
      icon: "📦",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: "🛍️",
    },
  ];

  const maxTrendValue = Math.max(
    1,
    ...data.monthlyTrends.flatMap((item) => [
      item.listings,
      item.orders,
    ])
  );

  const formatMonth = (month: string) => {
    const [year, monthNumber] = month.split("-");
    return new Date(Number(year), Number(monthNumber) - 1).toLocaleDateString(
      "en-US",
      { month: "short", year: "2-digit" }
    );
  };

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-[#87947A]">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#393B32]">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-[#77766D]">
          Monitor your BecheDaw marketplace at a glance.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#77766D]">
                {card.title}
              </p>
              <span className="text-2xl">{card.icon}</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#393B32]">
              {card.value.toLocaleString()}
            </h2>

            {card.detail && (
              <p className="mt-2 text-xs text-[#77766D]">
                {card.detail}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Revenue */}
      <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm">
        <p className="text-sm font-medium text-[#77766D]">
          Total Revenue
        </p>

        <h2 className="mt-3 text-3xl font-bold text-[#393B32]">
          ৳{stats.totalRevenue.toLocaleString("en-BD")}
        </h2>

        <p className="mt-2 text-sm text-[#77766D]">
          Total revenue from successfully paid orders.
        </p>
      </div>

      {/* Listing Status */}
      <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#393B32]">
          Listing Overview
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-green-700">Active Listings</p>
            <p className="mt-2 text-2xl font-bold text-green-800">
              {stats.listings.active}
            </p>
          </div>

          <div className="rounded-lg bg-yellow-50 p-4">
            <p className="text-sm text-yellow-700">Pending Listings</p>
            <p className="mt-2 text-2xl font-bold text-yellow-800">
              {stats.listings.pending}
            </p>
          </div>

          <div className="rounded-lg bg-[#F3EEE3] p-4">
            <p className="text-sm text-[#77766D]">Sold Listings</p>
            <p className="mt-2 text-2xl font-bold text-[#393B32]">
              {stats.listings.sold}
            </p>
          </div>
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#393B32]">
          Monthly Activity
        </h2>

        <p className="mt-2 text-sm text-[#77766D]">
          Listings and orders created over the last six months.
        </p>

        <div className="mt-6 flex flex-wrap gap-5 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-[#87947A]" />
            Listings
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-[#D5B45C]" />
            Orders
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {data.monthlyTrends.map((item) => (
            <div key={item.month}>
              <p className="mb-2 text-sm font-semibold text-[#393B32]">
                {formatMonth(item.month)}
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#F3EEE3]">
                    <div
                      className="h-full rounded-full bg-[#87947A]"
                      style={{
                        width: `${
                          (item.listings / maxTrendValue) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right text-sm text-[#77766D]">
                    {item.listings}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#F3EEE3]">
                    <div
                      className="h-full rounded-full bg-[#D5B45C]"
                      style={{
                        width: `${
                          (item.orders / maxTrendValue) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right text-sm text-[#77766D]">
                    {item.orders}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}