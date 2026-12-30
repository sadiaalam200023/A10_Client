
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FiSearch, FiMapPin, FiShoppingBag } from "react-icons/fi";

interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  images: string[];
  category: string;
  sellerName: string;
}

export default function BrowseListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/listings`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch listings.");
        }

        setListings(result.data);

       const uniqueCategories: string[] = Array.from(
  new Set<string>(
    (result.data as Listing[])
      .map((listing) => listing.category)
      .filter((category): category is string => Boolean(category))
  )
);

setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error loading listings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const filteredListings = useMemo(() => {
    return listings.filter((listing) => {
      const matchesSearch =
        listing.title.toLowerCase().includes(search.toLowerCase()) ||
        listing.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        listing.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [listings, search, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F8F6F0] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#87947A]">
            Explore BecheDaw
          </p>

          <h1 className="text-3xl font-bold text-[#393B32] sm:text-4xl">
            Find Something You will Love
          </h1>

          <p className="mt-3 text-[#77766D]">
            Discover pre-loved treasures and give good things a second home.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-8 max-w-2xl">
          <div className="flex items-center gap-3 rounded-2xl border border-[#E9DDCC] bg-[#FFFDF8] px-5 py-4 shadow-sm">
            <FiSearch className="text-[#87947A]" size={20} />

            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm text-[#393B32] outline-none placeholder:text-[#A19D91]"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {["All", ...categories].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-[#87947A] text-white"
                  : "border border-[#E9DDCC] bg-[#FFFDF8] text-[#77766D] hover:bg-[#E9EEDD]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#393B32]">
            All Listings
          </h2>

          <p className="text-sm text-[#99958A]">
            {filteredListings.length} products found
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-75 items-center justify-center">
            <span className="loading loading-spinner loading-lg text-[#87947A]" />
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFDF8] px-6 py-20 text-center">
            <FiShoppingBag size={45} className="mx-auto mb-4 text-[#BDBCB2]" />

            <h3 className="text-xl font-bold text-[#393B32]">
              No listings found
            </h3>

            <p className="mt-2 text-sm text-[#99958A]">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredListings.map((listing) => (
              <Link
                href={`/listings/${listing._id}`}
                key={listing._id}
                className="group overflow-hidden rounded-2xl border border-[#E9DDCC] bg-[#FFFDF8] transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="flex h-56 items-center justify-center overflow-hidden bg-[#F3EEE3]">
                  {listing.images?.length > 0 ? (
                    <img
                      src={listing.images[0]}
                      alt={listing.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <FiShoppingBag size={45} className="text-[#C7C0B2]" />
                  )}
                </div>

                {/* Information */}
                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E9EEDD] px-3 py-1 text-xs font-semibold text-[#526047]">
                      {listing.category || "Other"}
                    </span>

                    <span className="text-xs capitalize text-[#99958A]">
                      {listing.condition}
                    </span>
                  </div>

                  <h3 className="truncate text-lg font-bold text-[#393B32] group-hover:text-[#87947A]">
                    {listing.title}
                  </h3>

                  <p className="mt-2 text-xl font-bold text-[#87947A]">
                    ৳{listing.price.toLocaleString("en-BD")}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[#99958A]">
                    <FiMapPin size={14} />
                    <span className="truncate">
                      {listing.location || "Location not specified"}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-[#E9DDCC] pt-4">
                    <p className="text-xs text-[#77766D]">
                      Seller: {listing.sellerName || "BecheDaw Seller"}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
