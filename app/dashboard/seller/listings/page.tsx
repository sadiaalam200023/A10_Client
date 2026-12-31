
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Listing {
  _id: string;
  title: string;
  price: number;
  status: string;
  views?: number;
  createdAt: string;
}

export default function SellerListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadListings = async () => {
      try {
        const response = await fetch(`${API_URL}/api/seller/listings`, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load listings.");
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
  }, []);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this listing?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/api/seller/listings/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete listing.");
      }

      setListings((previous) =>
        previous.filter((listing) => listing._id !== id)
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Could not delete listing.");
    }
  };

  if (loading) {
    return <p className="py-10 text-center text-[#77766D]">Loading listings...</p>;
  }

  if (error) {
    return <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#393B32]">My Listings</h1>
          <p className="mt-1 text-sm text-[#77766D]">
            Manage the products you have listed on BecheDaw.
          </p>
        </div>

     
      </div>

      {listings.length === 0 ? (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-10 text-center">
          <h2 className="text-lg font-semibold text-[#393B32]">
            No listings yet
          </h2>
          <p className="mt-2 text-sm text-[#77766D]">
            Create your first listing to start selling.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3EEE3] text-[#393B32]">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Views</th>
                <th className="p-4">Date Added</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {listings.map((listing) => (
                <tr key={listing._id} className="border-t border-[#E9DDCC]">
                  <td className="p-4 font-medium text-[#393B32]">
                    {listing.title}
                  </td>
                  <td className="p-4">
                    ৳{listing.price?.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs capitalize text-[#393B32]">
                      {listing.status}
                    </span>
                  </td>
                  <td className="p-4">{listing.views ?? 0}</td>
                  <td className="p-4">
                    {new Date(listing.createdAt).toLocaleDateString()}
                  </td>
                  <td className="space-x-3 whitespace-nowrap p-4">
                    <Link
                      href={`/dashboard/seller/listings/${listing._id}/edit`}
                      className="font-medium text-[#687A5C] hover:underline"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(listing._id)}
                      className="font-medium text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
