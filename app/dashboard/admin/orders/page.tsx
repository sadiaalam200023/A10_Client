
"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Order {
  _id: string;
  listingId?: string;
  buyerId?: string;
  sellerId?: string;
  listingTitle?: string;
  buyerName?: string;
  buyerEmail?: string;
  sellerName?: string;
  sellerEmail?: string;
  amount: number;
  currency?: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
  checkoutSessionId?: string;
  transactionId?: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (status !== "all") params.set("status", status);
        if (paymentStatus !== "all") {
          params.set("paymentStatus", paymentStatus);
        }

        const query = params.toString();

        const response = await fetch(
          `${API_URL}/api/admin/orders${query ? `?${query}` : ""}`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders.");
        }

        setOrders(data.orders || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [status, paymentStatus]);

  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

    return (
      order._id.toLowerCase().includes(searchText) ||
      order.listingTitle?.toLowerCase().includes(searchText) ||
      order.buyerName?.toLowerCase().includes(searchText) ||
      order.buyerEmail?.toLowerCase().includes(searchText) ||
      order.sellerName?.toLowerCase().includes(searchText) ||
      order.sellerEmail?.toLowerCase().includes(searchText)
    );
  });

  const formatStatus = (value?: string) => {
    if (!value) return "Unknown";

    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const formatAmount = (order: Order) => {
    if (order.currency?.toUpperCase() === "USD") {
      return `$${order.amount?.toLocaleString()}`;
    }

    return `৳${order.amount?.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#393B32]">
          Manage Orders
        </h1>
        <p className="mt-1 text-sm text-[#77766D]">
          View and monitor all marketplace orders.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-4">
          <p className="text-sm text-[#77766D]">Total Orders</p>
          <p className="mt-1 text-2xl font-bold text-[#393B32]">
            {orders.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-4">
          <p className="text-sm text-[#77766D]">Paid</p>
          <p className="mt-1 text-2xl font-bold text-[#393B32]">
            {orders.filter((order) => order.paymentStatus === "paid").length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-4">
          <p className="text-sm text-[#77766D]">Pending</p>
          <p className="mt-1 text-2xl font-bold text-[#393B32]">
            {orders.filter((order) => order.status === "pending").length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-4">
          <p className="text-sm text-[#77766D]">Delivered</p>
          <p className="mt-1 text-2xl font-bold text-[#393B32]">
            {orders.filter((order) => order.status === "delivered").length}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          placeholder="Search order, listing, buyer or seller..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32] outline-none focus:border-[#87947A]"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32]"
        >
          <option value="all">All Order Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32]"
        >
          <option value="all">All Payment Statuses</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-[#77766D]">
          Loading orders...
        </p>
      ) : filteredOrders.length === 0 ? (
        <p className="rounded-xl bg-[#FFFDF8] p-8 text-center text-[#77766D]">
          No orders found.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3EEE3] text-[#393B32]">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Listing</th>
                <th className="p-4">Buyer</th>
                <th className="p-4">Seller</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Order Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id} className="border-t border-[#E9DDCC]">
                  <td className="p-4 font-medium text-[#393B32]">
                    {order._id.slice(-8)}
                  </td>

                  <td className="p-4">
                    {order.listingTitle || "Listing unavailable"}
                  </td>

                  <td className="p-4">
                    {order.buyerName || order.buyerEmail || "Unknown"}
                  </td>

                  <td className="p-4">
                    {order.sellerName || order.sellerEmail || "Unknown"}
                  </td>

                  <td className="p-4 font-medium">
                    {formatAmount(order)}
                  </td>

                  <td className="p-4">
                    {formatStatus(order.paymentStatus)}
                  </td>

                  <td className="p-4">
                    {formatStatus(order.status)}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="text-[#687A5C] hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedOrder && (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6">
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

          <div className="mt-4 grid gap-3 text-sm text-[#393B32] md:grid-cols-2">
            <p><strong>Order ID:</strong> {selectedOrder._id}</p>
            <p><strong>Listing:</strong> {selectedOrder.listingTitle || "Unavailable"}</p>
            <p><strong>Amount:</strong> {formatAmount(selectedOrder)}</p>
            <p><strong>Payment:</strong> {formatStatus(selectedOrder.paymentStatus)}</p>
            <p><strong>Order Status:</strong> {formatStatus(selectedOrder.status)}</p>
            <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>

            <div>
              <strong>Buyer:</strong>
              <p>{selectedOrder.buyerName || "Unknown"}</p>
              <p>{selectedOrder.buyerEmail || "N/A"}</p>
            </div>

            <div>
              <strong>Seller:</strong>
              <p>{selectedOrder.sellerName || "Unknown"}</p>
              <p>{selectedOrder.sellerEmail || "N/A"}</p>
            </div>

            <p className="break-all md:col-span-2">
              <strong>Stripe Checkout Session:</strong>{" "}
              {selectedOrder.checkoutSessionId || "N/A"}
            </p>

            <p className="break-all md:col-span-2">
              <strong>Transaction ID:</strong>{" "}
              {selectedOrder.transactionId || "N/A"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
