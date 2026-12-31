

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Order {
  _id: string;
  listingId: string;
  listingTitle?: string;
  amount: number;
  currency: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function BuyerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [reviewOrder, setReviewOrder] = useState<Order | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const fetchOrders = async () => {
    try {
      const response = await fetch(`${API_URL}/api/buyer/orders`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load orders.");
      }

      setOrders(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const loadOrders = async () => {
    try {
      const response = await fetch(`${API_URL}/api/buyer/orders`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load orders.");
      }

      setOrders(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  loadOrders();
}, []);

  const markAsDelivered = async (orderId: string) => {
    if (!confirm("Have you received this product?")) return;

    try {
      setActionLoading(true);

      const response = await fetch(
        `${API_URL}/api/buyer/orders/${orderId}/deliver`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not update order.");
      }

      await fetchOrders();
      setSelectedOrder(null);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setActionLoading(false);
    }
  };

  const submitReview = async () => {
    if (!reviewOrder || !comment.trim()) {
      alert("Please enter a review comment.");
      return;
    }

    try {
      setActionLoading(true);

      const response = await fetch(`${API_URL}/api/buyer/reviews`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: reviewOrder._id,
          listingId: reviewOrder.listingId,
          rating,
          comment,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not submit review.");
      }

      alert("Your review has been submitted!");
      setReviewOrder(null);
      setComment("");
      setRating(5);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setActionLoading(false);
    }
  };

  const formatStatus = (status: string) =>
    status
      ? status.charAt(0).toUpperCase() + status.slice(1)
      : "N/A";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#393B32]">My Orders</h1>
        <p className="mt-2 text-sm text-[#77766D]">
          View and track your purchases on BecheDaw.
        </p>
      </div>

      {loading && (
        <p className="rounded-xl bg-[#FFFDF8] p-8 text-center text-[#77766D]">
          Loading your orders...
        </p>
      )}

      {!loading && error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="rounded-xl border border-[#DDD5C7] bg-[#FFFDF8] p-10 text-center">
          <h2 className="font-semibold text-[#393B32]">
            You havenot placed any orders yet.
          </h2>
          <p className="mt-2 text-sm text-[#77766D]">
            Browse listings to find something you like.
          </p>
          <Link
            href="/listings"
            className="mt-5 inline-block rounded-lg bg-[#87947A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#727F66]"
          >
            Browse Listings
          </Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-[#DDD5C7] bg-[#FFFDF8]">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-[#DDD5C7] bg-[#F3EEE3] text-[#55564D]">
              <tr>
                <th className="px-4 py-4">Order ID</th>
                <th className="px-4 py-4">Listing</th>
                <th className="px-4 py-4">Amount</th>
                <th className="px-4 py-4">Payment</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E9DDCC]">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-[#FAF7F0]">
                  <td className="px-4 py-4 font-medium text-[#77766D]">
                    {order._id.slice(-8).toUpperCase()}
                  </td>

                  <td className="px-4 py-4 font-medium text-[#393B32]">
                    {order.listingTitle || "Listing unavailable"}
                  </td>

                  <td className="px-4 py-4 font-semibold text-[#393B32]">
                    {order.currency === "BDT" ? "৳" : ""}
                    {order.amount?.toLocaleString("en-BD")}
                    {order.currency !== "BDT" && ` ${order.currency}`}
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs font-semibold text-[#55564D]">
                      {formatStatus(order.paymentStatus)}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-[#E5EBDD] px-3 py-1 text-xs font-semibold text-[#526348]">
                      {formatStatus(order.status)}
                    </span>
                  </td>

                  <td className="space-x-2 whitespace-nowrap px-4 py-4">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="font-semibold text-[#687A5B] hover:underline"
                    >
                      Details
                    </button>

                    {order.status === "shipped" && (
                      <button
                        onClick={() => markAsDelivered(order._id)}
                        disabled={actionLoading}
                        className="font-semibold text-[#9A7830] hover:underline disabled:opacity-50"
                      >
                        Mark Delivered
                      </button>
                    )}

                    {order.status === "delivered" && (
                      <button
                        onClick={() => setReviewOrder(order)}
                        className="font-semibold text-[#687A5B] hover:underline"
                      >
                        Leave Review
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order Details */}
      {selectedOrder && (
        <div className="rounded-xl border border-[#DDD5C7] bg-[#FFFDF8] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#393B32]">
              Order Details
            </h2>
            <button
              onClick={() => setSelectedOrder(null)}
              className="text-sm text-[#77766D] hover:underline"
            >
              Close
            </button>
          </div>

          <div className="mt-4 space-y-3 text-sm text-[#55564D]">
            <p><strong>Order ID:</strong> {selectedOrder._id}</p>
            <p><strong>Listing:</strong> {selectedOrder.listingTitle || "Listing unavailable"}</p>
            <p><strong>Amount:</strong> ৳{selectedOrder.amount?.toLocaleString("en-BD")}</p>
            <p><strong>Payment Status:</strong> {formatStatus(selectedOrder.paymentStatus)}</p>
            <p><strong>Order Status:</strong> {formatStatus(selectedOrder.status)}</p>
            <p><strong>Order Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Review Form */}
      {reviewOrder && (
        <div className="rounded-xl border border-[#DDD5C7] bg-[#FFFDF8] p-6">
          <h2 className="text-lg font-bold text-[#393B32]">
            Leave a Review
          </h2>
          <p className="mt-1 text-sm text-[#77766D]">
            {reviewOrder.listingTitle}
          </p>

          <label className="mt-5 block text-sm font-semibold text-[#393B32]">
            Rating
          </label>

          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="mt-2 rounded-lg border border-[#DDD5C7] bg-white px-3 py-2 text-sm"
          >
            {[5, 4, 3, 2, 1].map((number) => (
              <option key={number} value={number}>
                {number} Stars
              </option>
            ))}
          </select>

          <label className="mt-4 block text-sm font-semibold text-[#393B32]">
            Your Comment
          </label>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Share your experience..."
            className="mt-2 w-full rounded-lg border border-[#DDD5C7] bg-white p-3 text-sm outline-none focus:border-[#87947A]"
          />

          <div className="mt-4 flex gap-3">
            <button
              onClick={submitReview}
              disabled={actionLoading}
              className="rounded-lg bg-[#87947A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#727F66] disabled:opacity-50"
            >
              {actionLoading ? "Submitting..." : "Submit Review"}
            </button>

            <button
              onClick={() => setReviewOrder(null)}
              className="rounded-lg border border-[#DDD5C7] px-5 py-2.5 text-sm text-[#55564D]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
