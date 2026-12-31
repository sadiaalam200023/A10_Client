
"use client";

import { useEffect, useState } from "react";

type Sale = {
  _id: string;
  amount: number;
  currency: string;
  paymentStatus: string;
  status: string;
  createdAt: string;
  listingTitle: string;
  buyerName: string;
  buyerEmail: string;
};

export default function SellerSalesPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchSales = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller/sales`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load sales.");
      }

      setSales(data.sales || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const loadSales = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller/sales`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load sales.");
      }

      setSales(data.sales || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  loadSales();
}, []);

  const handleShip = async (orderId: string) => {
    if (!confirm("Are you sure you want to mark this order as shipped?")) {
      return;
    }

    setUpdatingId(orderId);
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller/sales/${orderId}/ship`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update order.");
      }

      await fetchSales();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const statusStyle = (status: string) => {
    switch (status) {
      case "paid":
      case "delivered":
        return "bg-green-100 text-green-700";
      case "confirmed":
      case "shipped":
        return "bg-blue-100 text-blue-700";
      case "pending":
      case "unpaid":
        return "bg-yellow-100 text-yellow-700";
      case "cancelled":
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return <p className="p-6 text-[#77766D]">Loading sales...</p>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#393B32]">My Sales</h1>
        <p className="mt-2 text-sm text-[#77766D]">
          Manage orders received for your listings.
        </p>
      </div>

      {error && (
        <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
          <p className="text-sm text-[#77766D]">Total Orders</p>
          <p className="mt-2 text-2xl font-bold text-[#393B32]">
            {sales.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
          <p className="text-sm text-[#77766D]">Paid Orders</p>
          <p className="mt-2 text-2xl font-bold text-[#393B32]">
            {sales.filter((sale) => sale.paymentStatus === "paid").length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
          <p className="text-sm text-[#77766D]">Pending Shipments</p>
          <p className="mt-2 text-2xl font-bold text-[#393B32]">
            {
              sales.filter(
                (sale) =>
                  sale.status === "confirmed" &&
                  sale.paymentStatus === "paid"
              ).length
            }
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F3EEE3] text-[#393B32]">
            <tr>
              <th className="px-4 py-4">Product</th>
              <th className="px-4 py-4">Buyer</th>
              <th className="px-4 py-4">Amount</th>
              <th className="px-4 py-4">Payment</th>
              <th className="px-4 py-4">Order Status</th>
              <th className="px-4 py-4">Date</th>
              <th className="px-4 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E9DDCC]">
            {sales.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-[#77766D]"
                >
                  You havent received any orders yet.
                </td>
              </tr>
            ) : (
              sales.map((sale) => (
                <tr key={sale._id} className="text-[#393B32]">
                  <td className="px-4 py-4 font-medium">
                    {sale.listingTitle || "Deleted listing"}
                  </td>

                  <td className="px-4 py-4">
                    <p>{sale.buyerName || "Buyer"}</p>
                    <p className="text-xs text-[#77766D]">
                      {sale.buyerEmail || "No email"}
                    </p>
                  </td>

                  <td className="px-4 py-4 font-semibold">
                    ৳{Number(sale.amount || 0).toLocaleString("en-BD")}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                        sale.paymentStatus
                      )}`}
                    >
                      {sale.paymentStatus}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                        sale.status
                      )}`}
                    >
                      {sale.status}
                    </span>
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    {sale.createdAt
                      ? new Date(sale.createdAt).toLocaleDateString()
                      : "—"}
                  </td>

                  <td className="px-4 py-4">
                    {sale.status === "confirmed" &&
                    sale.paymentStatus === "paid" ? (
                      <button
                        onClick={() => handleShip(sale._id)}
                        disabled={updatingId === sale._id}
                        className="whitespace-nowrap rounded-lg bg-[#87947A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#737F67] disabled:opacity-60"
                      >
                        {updatingId === sale._id
                          ? "Updating..."
                          : "Mark Shipped"}
                      </button>
                    ) : sale.status === "shipped" ? (
                      <span className="text-xs text-[#77766D]">
                        Awaiting buyer delivery confirmation
                      </span>
                    ) : (
                      <span className="text-xs text-[#77766D]">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
