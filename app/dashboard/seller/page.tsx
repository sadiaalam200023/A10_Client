
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Stats {
  totalListings: number;
  activeListings: number;
  pendingListings: number;
  soldListings: number;
  totalOrders: number;
  totalRevenue: number;
  pendingShipments: number;
}

interface Order {
  _id: string;
  listingTitle?: string;
  buyerName?: string;
  buyerEmail?: string;
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function SellerDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await fetch(`${API_URL}/api/seller/dashboard`, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load dashboard.");
        }

        setStats(data.stats);
        setOrders(data.recentOrders || []);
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

  const cards = [
    { title: "Total Listings", value: stats?.totalListings ?? 0 },
    { title: "Active Listings", value: stats?.activeListings ?? 0 },
    { title: "Pending Listings", value: stats?.pendingListings ?? 0 },
    { title: "Sold Listings", value: stats?.soldListings ?? 0 },
    { title: "Total Orders", value: stats?.totalOrders ?? 0 },
    { title: "Total Revenue", value: `৳${(stats?.totalRevenue ?? 0).toLocaleString()}` },
    { title: "Pending Shipments", value: stats?.pendingShipments ?? 0 },
  ];

  if (loading) {
    return (
      <p className="py-12 text-center text-[#77766D]">
        Loading seller dashboard...
      </p>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-red-50 p-5 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-[#393B32]">
          Seller Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#77766D]">
          Manage your listings, sales, and orders.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5"
          >
            <p className="text-sm text-[#77766D]">{card.title}</p>
            <p className="mt-2 text-2xl font-bold text-[#393B32]">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#393B32]">
            Recent Orders
          </h2>
          <Link
            href="/dashboard/seller/sales"
            className="text-sm font-medium text-[#687A5C] hover:underline"
          >
            View All
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#77766D]">
            You havent received any orders yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F3EEE3] text-[#393B32]">
                <tr>
                  <th className="p-3">Listing</th>
                  <th className="p-3">Buyer</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-t border-[#E9DDCC]">
                    <td className="p-3">
                      {order.listingTitle || "Unavailable"}
                    </td>
                    <td className="p-3">
                      {order.buyerName || order.buyerEmail || "Unknown"}
                    </td>
                    <td className="p-3">
                      ৳{order.amount?.toLocaleString()}
                    </td>
                    <td className="p-3 capitalize">
                      {order.paymentStatus}
                    </td>
                    <td className="p-3 capitalize">
                      {order.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
