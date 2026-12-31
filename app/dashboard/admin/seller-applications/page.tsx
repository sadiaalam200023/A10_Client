"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type SellerStatus = "pending" | "approved" | "rejected";

interface Application {
  _id: string;
  userId: string;
  businessName: string;
  businessDescription: string;
  status: SellerStatus;
  createdAt: string;
  user: {
    name: string;
    email: string;
    role: string;
    sellerStatus?: string;
  };
}

interface SellerDetails {
  application: Application & {
    nidPassportNumber?: string;
  };
  seller: {
    name: string;
    email: string;
    role: string;
    sellerStatus?: string;
    createdAt?: string;
  };
  listings: {
    _id: string;
    title: string;
    price: number;
    status: string;
  }[];
  sales: {
    _id: string;
    amount: number;
    status: string;
    paymentStatus: string;
    createdAt?: string;
  }[];
  totalSales: number;
  paidRevenue: number;
}

export default function ManageSellersPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<SellerDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [reviewing, setReviewing] = useState(false);

  const fetchApplications = async (status = "all") => {
    setLoading(true);
    setError("");

    try {
      const query = status === "all" ? "" : `?status=${status}`;

      const response = await fetch(
        `${API_URL}/api/admin/sellers${query}`,
        { credentials: "include" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load applications.");
      }

      setApplications(result.applications);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadApplications = async () => {
      await fetchApplications();
    };

    loadApplications();
  }, []);

  const handleFilterChange = (status: string) => {
    setFilter(status);
    setSelected(null);
    fetchApplications(status);
  };

  const viewDetails = async (applicationId: string) => {
    setDetailsLoading(true);
    setSelected(null);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/sellers/${applicationId}`,
        { credentials: "include" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load seller details.");
      }

      setSelected(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const reviewApplication = async (
    applicationId: string,
    status: "approved" | "rejected"
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${status} this seller application?`
    );

    if (!confirmed) return;

    setReviewing(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/sellers/${applicationId}/review`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to review application.");
      }

      setSelected(null);
      await fetchApplications(filter);
      alert(result.message);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setReviewing(false);
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const formatStatus = (status: string) =>
    status
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const statusStyle = (status: string) => {
    if (status === "approved") return "bg-green-100 text-green-700";
    if (status === "rejected") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-[#87947A]">
          Administration
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#393B32]">
          Manage Sellers
        </h1>
        <p className="mt-2 text-[#77766D]">
          Review seller applications and manage approved sellers.
        </p>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-3">
        {["all", "pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => handleFilterChange(status)}
            className={`rounded-lg px-5 py-2 text-sm font-semibold capitalize ${
              filter === status
                ? "bg-[#87947A] text-white"
                : "border border-[#E9DDCC] bg-[#FFFDF8] text-[#393B32]"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Applications Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] shadow-sm">
        <div className="border-b border-[#E9DDCC] p-5">
          <h2 className="text-lg font-bold text-[#393B32]">
            Seller Applications ({applications.length})
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-[#77766D]">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="p-6 text-[#77766D]">
            No seller applications found.
          </p>
        ) : (
          <table className="w-full min-w-187.5 text-left text-sm">
            <thead className="bg-[#F3EEE3] text-[#393B32]">
              <tr>
                <th className="px-5 py-4">Applicant</th>
                <th className="px-5 py-4">Business</th>
                <th className="px-5 py-4">Applied On</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr
                  key={application._id}
                  className="border-t border-[#E9DDCC] text-[#393B32]"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold">
                      {application.user?.name || "Unknown"}
                    </p>
                    <p className="mt-1 text-xs text-[#77766D]">
                      {application.user?.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    {application.businessName}
                  </td>

                  <td className="px-5 py-4">
                    {formatDate(application.createdAt)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                        application.status
                      )}`}
                    >
                      {formatStatus(application.status)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => viewDetails(application._id)}
                      className="font-semibold text-[#71805F] hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {detailsLoading && (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 text-[#77766D]">
          Loading seller details...
        </div>
      )}

      {/* Application Details */}
      {selected && (
        <div className="space-y-6 rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#393B32]">
              Seller Application Details
            </h2>
            <button
              onClick={() => setSelected(null)}
              className="text-sm font-semibold text-[#77766D] hover:text-[#393B32]"
            >
              Close
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-[#77766D]">Applicant Name</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selected.seller.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Email</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selected.seller.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Business Name</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selected.application.businessName}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">NID / Passport Number</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selected.application.nidPassportNumber || "Not provided"}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-sm text-[#77766D]">
                Business Description
              </p>
              <p className="mt-1 text-[#393B32]">
                {selected.application.businessDescription}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Application Status</p>
              <span
                className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                  selected.application.status
                )}`}
              >
                {formatStatus(selected.application.status)}
              </span>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Applied On</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {formatDate(selected.application.createdAt)}
              </p>
            </div>
          </div>

          {/* Listings */}
          <div className="border-t border-[#E9DDCC] pt-5">
            <h3 className="text-lg font-bold text-[#393B32]">
              Seller Listings ({selected.listings.length})
            </h3>

            {selected.listings.length === 0 ? (
              <p className="mt-3 text-sm text-[#77766D]">
                No listings found.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {selected.listings.map((listing) => (
                  <div
                    key={listing._id}
                    className="flex flex-wrap justify-between gap-3 rounded-lg bg-[#F3EEE3] p-3 text-sm"
                  >
                    <span className="font-medium text-[#393B32]">
                      {listing.title}
                    </span>
                    <span className="text-[#77766D]">
                      ৳{listing.price?.toLocaleString("en-BD")} ·{" "}
                      {formatStatus(listing.status)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sales */}
          <div className="border-t border-[#E9DDCC] pt-5">
            <h3 className="text-lg font-bold text-[#393B32]">
              Sales Overview
            </h3>

            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-[#F3EEE3] p-4">
                <p className="text-sm text-[#77766D]">Total Orders</p>
                <p className="mt-1 text-2xl font-bold text-[#393B32]">
                  {selected.totalSales}
                </p>
              </div>

              <div className="rounded-lg bg-[#F3EEE3] p-4">
                <p className="text-sm text-[#77766D]">Paid Order Amount</p>
                <p className="mt-1 text-2xl font-bold text-[#393B32]">
                  ৳{selected.paidRevenue.toLocaleString("en-BD")}
                </p>
              </div>
            </div>

            {selected.sales.length > 0 && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-137.5 text-left text-sm">
                  <thead className="bg-[#F3EEE3] text-[#393B32]">
                    <tr>
                      <th className="px-4 py-3">Order ID</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Payment</th>
                      <th className="px-4 py-3">Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selected.sales.map((sale) => (
                      <tr
                        key={sale._id}
                        className="border-t border-[#E9DDCC]"
                      >
                        <td className="px-4 py-3 font-mono text-xs">
                          {sale._id.slice(-8)}
                        </td>
                        <td className="px-4 py-3">
                          ৳{(sale.amount || 0).toLocaleString("en-BD")}
                        </td>
                        <td className="px-4 py-3">
                          {formatStatus(sale.paymentStatus)}
                        </td>
                        <td className="px-4 py-3">
                          {formatStatus(sale.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Review Actions */}
          {selected.application.status === "pending" && (
            <div className="flex flex-wrap justify-end gap-3 border-t border-[#E9DDCC] pt-5">
              <button
                disabled={reviewing}
                onClick={() =>
                  reviewApplication(selected.application._id, "rejected")
                }
                className="rounded-lg border border-red-200 px-5 py-3 font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                {reviewing ? "Please wait..." : "Reject Application"}
              </button>

              <button
                disabled={reviewing}
                onClick={() =>
                  reviewApplication(selected.application._id, "approved")
                }
                className="rounded-lg bg-[#87947A] px-5 py-3 font-semibold text-white hover:bg-[#737F67] disabled:opacity-50"
              >
                {reviewing ? "Please wait..." : "Approve Seller"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}