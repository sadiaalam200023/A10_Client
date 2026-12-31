"use client";

import { FormEvent, useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface User {
  _id: string;
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin";
  accountType?: string;
  sellerStatus?: string;
  createdAt?: string;
  emailVerified?: boolean;
}

interface Order {
  _id: string;
  buyerId: string;
  sellerId: string;
  listingId: string;
  listingTitle?: string;
  amount?: number;
  currency?: string;
  status: string;
  paymentStatus: string;
  createdAt?: string;
}

interface UserDetails {
  user: User;
  orders: Order[];
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedUser, setSelectedUser] = useState<UserDetails | null>(
    null
  );
  const [detailsLoading, setDetailsLoading] = useState(false);

  const fetchUsers = async (searchTerm = "") => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/users?search=${encodeURIComponent(searchTerm)}`,
        { credentials: "include" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load users.");
      }

      setUsers(result.users);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadUsers = async () => {
      await fetchUsers();
    };

    loadUsers();
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSelectedUser(null);
    fetchUsers(search);
  };

  const viewUserDetails = async (userId: string) => {
    setDetailsLoading(true);
    setSelectedUser(null);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/users/${userId}`,
        { credentials: "include" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load user details.");
      }

      setSelectedUser({
        user: result.user,
        orders: result.orders,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString();
  };

  const formatStatus = (status: string) => {
    return status
      .replaceAll("_", " ")
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-[#87947A]">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#393B32]">
          Manage Users
        </h1>

        <p className="mt-2 text-[#77766D]">
          View registered accounts and their marketplace activity.
        </p>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full rounded-lg border border-[#E9DDCC] bg-[#FFFDF8] px-4 py-3 text-[#393B32] outline-none focus:border-[#87947A]"
        />

        <button
          type="submit"
          className="rounded-lg bg-[#87947A] px-6 py-3 font-semibold text-white hover:bg-[#737F67]"
        >
          Search
        </button>

        <button
          type="button"
          onClick={() => {
            setSearch("");
            setSelectedUser(null);
            fetchUsers("");
          }}
          className="rounded-lg border border-[#E9DDCC] px-6 py-3 font-semibold text-[#393B32] hover:bg-[#F3EEE3]"
        >
          Reset
        </button>
      </form>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] shadow-sm">
        <div className="border-b border-[#E9DDCC] p-5">
          <h2 className="text-lg font-bold text-[#393B32]">
            Registered Accounts ({users.length})
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-[#77766D]">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-[#77766D]">No users found.</p>
        ) : (
          <table className="w-full min-w-175 text-left text-sm">
            <thead className="bg-[#F3EEE3] text-[#393B32]">
              <tr>
                <th className="px-5 py-4 font-semibold">Name</th>
                <th className="px-5 py-4 font-semibold">Email</th>
                <th className="px-5 py-4 font-semibold">Role</th>
                <th className="px-5 py-4 font-semibold">Joined</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="border-t border-[#E9DDCC] text-[#393B32]"
                >
                  <td className="px-5 py-4 font-medium">
                    {user.name || "Unnamed"}
                  </td>

                  <td className="px-5 py-4">{user.email}</td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs font-semibold capitalize">
                      {user.role || "N/A"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {formatDate(user.createdAt)}
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => viewUserDetails(user._id)}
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

      {/* User Details */}
      {detailsLoading && (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 text-[#77766D]">
          Loading user details...
        </div>
      )}

      {selectedUser && (
        <div className="space-y-6 rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#393B32]">
              User Details
            </h2>

            <button
              onClick={() => setSelectedUser(null)}
              className="text-sm font-semibold text-[#77766D] hover:text-[#393B32]"
            >
              Close
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-[#77766D]">Name</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selectedUser.user.name || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Email</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selectedUser.user.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Role</p>
              <p className="mt-1 font-semibold capitalize text-[#393B32]">
                {selectedUser.user.role}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Seller Status</p>
              <p className="mt-1 font-semibold capitalize text-[#393B32]">
                {selectedUser.user.sellerStatus || "Not applicable"}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Email Verified</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {selectedUser.user.emailVerified ? "Yes" : "No"}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Joined</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {formatDate(selectedUser.user.createdAt)}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-sm text-[#77766D]">User ID</p>
              <p className="mt-1 break-all font-mono text-xs text-[#393B32]">
                {selectedUser.user._id}
              </p>
            </div>
          </div>

          {/* User Orders */}
          <div className="border-t border-[#E9DDCC] pt-6">
            <h3 className="text-lg font-bold text-[#393B32]">
              Orders ({selectedUser.orders.length})
            </h3>

            {selectedUser.orders.length === 0 ? (
              <p className="mt-4 text-sm text-[#77766D]">
                This user has no orders.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-162.5 text-left text-sm">
                  <thead className="bg-[#F3EEE3] text-[#393B32]">
                    <tr>
                      <th className="px-4 py-3">Order ID</th>
                      <th className="px-4 py-3">Listing</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Payment</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedUser.orders.map((order) => (
                      <tr
                        key={order._id}
                        className="border-t border-[#E9DDCC] text-[#393B32]"
                      >
                        <td className="px-4 py-3 font-mono text-xs">
                          {order._id.slice(-8)}
                        </td>

                        <td className="px-4 py-3">
                          {order.listingTitle || "Listing unavailable"}
                        </td>

                        <td className="px-4 py-3">
                          ৳{(order.amount || 0).toLocaleString("en-BD")}
                        </td>

                        <td className="px-4 py-3 capitalize">
                          {formatStatus(order.paymentStatus || "unknown")}
                        </td>

                        <td className="px-4 py-3 capitalize">
                          {formatStatus(order.status || "unknown")}
                        </td>

                        <td className="px-4 py-3">
                          {formatDate(order.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}