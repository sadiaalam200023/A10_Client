
"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Listing {
  _id: string;
  title: string;
  description?: string;
  price: number;
  condition?: string;
  category?: string;
  images?: string[];
  status: string;
  isFeatured?: boolean;
  createdAt: string;
  sellerId: string;
  sellerName?: string;
  sellerEmail?: string;
}

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchListings = async () => {
    try {
      setLoading(true);
      setError("");

      const query = status === "all" ? "" : `?status=${status}`;

      const response = await fetch(
        `${API_URL}/api/admin/listings${query}`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch listings.");
      }

      setListings(data.listings || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const loadListings = async () => {
    try {
      setLoading(true);
      setError("");

      const query = status === "all" ? "" : `?status=${status}`;

      const response = await fetch(
        `${API_URL}/api/admin/listings${query}`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch listings.");
      }

      setListings(data.listings || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  loadListings();
}, [status]);

  const updateStatus = async (
    listingId: string,
    newStatus: "active" | "rejected"
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/api/admin/listings/${listingId}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update listing.");
      }

      setSelectedListing(null);
      await fetchListings();
      alert(data.message);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const toggleFeatured = async (listing: Listing) => {
    try {
      const response = await fetch(
        `${API_URL}/api/admin/listings/${listing._id}/feature`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ isFeatured: !listing.isFeatured }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update listing.");
      }

      await fetchListings();
      alert(data.message);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const filteredListings = listings.filter((listing) => {
    const searchText = search.toLowerCase();

    return (
      listing.title?.toLowerCase().includes(searchText) ||
      listing.sellerName?.toLowerCase().includes(searchText) ||
      listing.sellerEmail?.toLowerCase().includes(searchText)
    );
  });

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString();

  const formatStatus = (value: string) =>
    value.charAt(0).toUpperCase() + value.slice(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#393B32]">
          Manage Listings
        </h1>
        <p className="mt-1 text-sm text-[#77766D]">
          Review and manage marketplace listings.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {["pending", "active", "rejected", "sold"].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-4"
          >
            <p className="text-sm capitalize text-[#77766D]">{item}</p>
            <p className="mt-1 text-2xl font-bold text-[#393B32]">
              {listings.filter((listing) => listing.status === item).length}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          placeholder="Search by title or seller..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32] outline-none focus:border-[#87947A]"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32]"
        >
          <option value="all">All Listings</option>
          <option value="pending">Pending</option>
          <option value="active">Active</option>
          <option value="rejected">Rejected</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-[#77766D]">
          Loading listings...
        </p>
      ) : filteredListings.length === 0 ? (
        <p className="rounded-xl bg-[#FFFDF8] p-8 text-center text-[#77766D]">
          No listings found.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3EEE3] text-[#393B32]">
              <tr>
                <th className="p-4">Listing</th>
                <th className="p-4">Seller</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Featured</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredListings.map((listing) => (
                <tr key={listing._id} className="border-t border-[#E9DDCC]">
                  <td className="p-4">
                    <p className="font-semibold text-[#393B32]">
                      {listing.title}
                    </p>
                    <p className="text-xs text-[#77766D]">
                      {listing.category || "Uncategorized"}
                    </p>
                  </td>

                  <td className="p-4">
                    <p>{listing.sellerName || "Unknown"}</p>
                    <p className="text-xs text-[#77766D]">
                      {listing.sellerEmail}
                    </p>
                  </td>

                  <td className="p-4 font-medium">
                    ৳{listing.price?.toLocaleString()}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs text-[#393B32]">
                      {formatStatus(listing.status)}
                    </span>
                  </td>

                  <td className="p-4">
                    {listing.isFeatured ? "Yes" : "No"}
                  </td>

                  <td className="space-x-2 whitespace-nowrap p-4">
                    <button
                      onClick={() => setSelectedListing(listing)}
                      className="text-[#687A5C] hover:underline"
                    >
                      View
                    </button>

                    {listing.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(listing._id, "active")}
                          className="text-green-700 hover:underline"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => updateStatus(listing._id, "rejected")}
                          className="text-red-600 hover:underline"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {listing.status === "active" && (
                      <button
                        onClick={() => toggleFeatured(listing)}
                        className="text-[#9A7A24] hover:underline"
                      >
                        {listing.isFeatured ? "Unfeature" : "Feature"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedListing && (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#393B32]">
              Listing Details
            </h2>
            <button
              onClick={() => setSelectedListing(null)}
              className="text-sm text-[#77766D] hover:underline"
            >
              Close
            </button>
          </div>

          <div className="mt-4 space-y-2 text-sm text-[#393B32]">
            <p><strong>Title:</strong> {selectedListing.title}</p>
            <p><strong>Description:</strong> {selectedListing.description || "N/A"}</p>
            <p><strong>Category:</strong> {selectedListing.category || "N/A"}</p>
            <p><strong>Condition:</strong> {selectedListing.condition || "N/A"}</p>
            <p><strong>Price:</strong> ৳{selectedListing.price?.toLocaleString()}</p>
            <p><strong>Seller:</strong> {selectedListing.sellerName || "Unknown"}</p>
            <p><strong>Email:</strong> {selectedListing.sellerEmail || "N/A"}</p>
            <p><strong>Status:</strong> {formatStatus(selectedListing.status)}</p>
            <p><strong>Created:</strong> {formatDate(selectedListing.createdAt)}</p>
          </div>

          {selectedListing.images?.length ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {selectedListing.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={selectedListing.title}
                  className="h-28 w-28 rounded-lg border border-[#E9DDCC] object-cover"
                />
              ))}
            </div>
          ) : null}

          {selectedListing.status === "pending" && (
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => updateStatus(selectedListing._id, "active")}
                className="rounded-lg bg-[#87947A] px-4 py-2 text-white"
              >
                Approve Listing
              </button>

              <button
                onClick={() => updateStatus(selectedListing._id, "rejected")}
                className="rounded-lg bg-red-600 px-4 py-2 text-white"
              >
                Reject Listing
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
