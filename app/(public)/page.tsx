
 "use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiMapPin,
  FiArrowRight,
  FiPackage,
  FiUserPlus,
FiSearch,
FiCreditCard, FiCheckSquare,


} from "react-icons/fi";
import { FiGrid } from "react-icons/fi";
interface Listing {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: string;
  location: string;
  category: string;
  sellerName: string;
}

interface Category {
  _id: string;
  name: string;
  description: string;
  image: string;
}

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [listingsLoading, setListingsLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/listings/featured`
        );

        const result = await response.json();

        if (result.success) {
          setListings(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch featured listings:", error);
      } finally {
        setListingsLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/categories`
        );

        const result = await response.json();

        if (result.success) {
          setCategories(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchListings();
    fetchCategories();
  }, []);

  
return (
  <main>
    {/* Hero Section */}
    <section className="overflow-hidden bg-[#F3EEE3]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">

        {/* Hero Content */}
        <div className="max-w-xl">
          <span className="inline-flex items-center rounded-full bg-[#87947A]/15 px-4 py-2 text-sm font-semibold text-[#727F66]">
            A smarter way to buy & sell
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#393B32] sm:text-5xl lg:text-6xl">
            Give good things
            <span className="block text-[#87947A]">
              a second home.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#68695F] sm:text-lg">
            Discover pre-loved treasures, find amazing deals, and give
            everyday things a new beginning. Buy and sell with a community
            that believes good things deserve another chance.
          </p>

          {/* Hero Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-full bg-[#87947A] px-8 py-4 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-1 hover:bg-[#727F66]"
            >
              Start Selling
            </Link>

            <Link
              href="/listings"
              className="rounded-full border border-[#87947A] px-8 py-4 text-sm font-semibold text-[#393B32] transition-all hover:bg-[#87947A]/10"
            >
              Explore Listings
            </Link>
          </div>

          {/* Small Trust Message */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#68695F]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#87947A]" />
              Affordable finds
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D5B45C]" />
              Sustainable shopping
            </span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#D5B45C]/30 blur-2xl" />

          <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-[#87947A]/25 blur-2xl" />

          <div className="relative overflow-hidden rounded-4xl border-8 border-white/60 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000"
              alt="A curated collection of items for a new home"
              className="h-87.5 w-full object-cover sm:h-112.5 lg:h-130"
            />
          </div>

          {/* Floating Message */}
        
        </div>
      </div>
    </section>
    {/* Featured Listings Section */}
<section className="bg-[#FFFDF8] px-6 py-20 lg:px-8">
  <div className="mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <span className="text-sm font-semibold uppercase tracking-widest text-[#87947A]">
          Handpicked for you
        </span>

        <h2 className="mt-3 text-3xl font-bold text-[#393B32] sm:text-4xl">
          Featured Listings
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#77786D] sm:text-base">
          Discover pre-loved treasures selected from our community.
          Your next favourite find might be waiting here.
        </p>
      </div>

      <Link
        href="/listings"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#87947A] transition hover:gap-3"
      >
        Explore all listings <FiArrowRight />
      </Link>
    </div>

    {/* Loading State */}
    {listingsLoading && (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="animate-pulse overflow-hidden rounded-2xl border border-[#E9E2D6] bg-white"
          >
            <div className="h-52 bg-[#E9E2D6]" />

            <div className="space-y-3 p-5">
              <div className="h-4 w-3/4 rounded bg-[#E9E2D6]" />
              <div className="h-3 w-full rounded bg-[#E9E2D6]" />
              <div className="h-3 w-1/2 rounded bg-[#E9E2D6]" />
              <div className="h-8 w-1/3 rounded bg-[#E9E2D6]" />
            </div>
          </div>
        ))}
      </div>
    )}

    {/* Product Cards */}
    {!listingsLoading && listings.length > 0 && (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {listings.map((listing) => (
          <div
            key={listing._id}
            className="group overflow-hidden rounded-2xl border border-[#E9E2D6] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Product Image */}
            <div className="relative h-52 overflow-hidden bg-[#F3EEE3]">
              {listing.images && listing.images.length > 0 ? (
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-[#87947A]">
                  <FiPackage size={38} />
                  <span className="text-xs font-medium">
                    Image coming soon
                  </span>
                </div>
              )}

              <span className="absolute left-3 top-3 rounded-full bg-[#D5B45C] px-3 py-1 text-xs font-semibold text-[#393B32]">
                Featured
              </span>
            </div>

            {/* Product Information */}
            <div className="p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#87947A]/10 px-3 py-1 text-xs font-semibold text-[#727F66]">
                  {listing.category}
                </span>

                <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs font-medium capitalize text-[#68695F]">
                  {listing.condition}
                </span>
              </div>

              <h3 className="line-clamp-1 text-lg font-bold text-[#393B32]">
                {listing.title}
              </h3>

              <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#77786D]">
                {listing.description}
              </p>

              <p className="mt-4 text-xl font-bold text-[#87947A]">
                ৳{listing.price.toLocaleString("en-BD")}
              </p>

              <div className="mt-3 flex items-center gap-2 text-xs text-[#77786D]">
                <FiMapPin className="shrink-0" />
                <span className="line-clamp-1">{listing.location}</span>
              </div>

              <Link
                href={`/listings/${listing._id}`}
                className="mt-5 block rounded-full border border-[#87947A] py-2.5 text-center text-sm font-semibold text-[#87947A] transition-colors hover:bg-[#87947A] hover:text-white"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* Empty State */}
    {!listingsLoading && listings.length === 0 && (
      <div className="rounded-2xl border border-dashed border-[#D8CFBE] bg-[#F3EEE3]/50 px-6 py-16 text-center">
        <FiPackage className="mx-auto text-[#87947A]" size={42} />

        <h3 className="mt-4 text-xl font-bold text-[#393B32]">
          No featured listings yet
        </h3>

        <p className="mt-2 text-sm text-[#77786D]">
          Check back soon for exciting finds from our community.
        </p>

        <Link
          href="/listings"
          className="mt-6 inline-block rounded-full bg-[#87947A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#727F66]"
        >
          Browse All Listings
        </Link>
      </div>
    )}

  </div>
</section>

{/* Popular Categories */}
<section className="bg-[#FFFDF8] px-6 py-20">
  <div className="mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#87947A]">
          Explore & Discover
        </p>
        <h2 className="text-3xl font-bold text-[#393B32] sm:text-4xl">
          Browse Popular Categories
        </h2>
        <p className="mt-3 max-w-xl text-[#77766D]">
          Find something useful, beautiful, or unexpected in our community marketplace.
        </p>
      </div>

      <Link
        href="/categories"
        className="flex items-center gap-2 font-semibold text-[#68775D] transition hover:text-[#393B32]"
      >
        View All Categories <FiArrowRight />
      </Link>
    </div>

    {/* Loading State */}
    {categoriesLoading ? (
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-52 animate-pulse rounded-2xl bg-[#F3EEE3]"
          />
        ))}
      </div>
    ) : categories.length > 0 ? (
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/listings?category=${category._id}`}
            className="group overflow-hidden rounded-2xl border border-[#E9DDCC] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Category Image */}
            <div className="flex h-36 items-center justify-center overflow-hidden bg-[#F3EEE3]">
              {category.image ? (
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <FiGrid className="text-4xl text-[#87947A]" />
                </div>
              )}
            </div>

            {/* Category Details */}
            <div className="p-4">
              <h3 className="font-semibold text-[#393B32] transition group-hover:text-[#87947A]">
                {category.name}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-[#88877E]">
                {category.description || "Explore available items in this category."}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#87947A]">
                Explore <FiArrowRight />
              </span>
            </div>
          </Link>
        ))}
      </div>
    ) : (
      <div className="rounded-2xl bg-[#F3EEE3] px-6 py-12 text-center">
        <FiGrid className="mx-auto mb-3 text-3xl text-[#87947A]" />
        <h3 className="font-semibold text-[#393B32]">
          No categories available yet
        </h3>
        <p className="mt-2 text-sm text-[#77766D]">
          Please check back later.
        </p>
      </div>
    )}
  </div>
</section>


{/* How BecheDaw Works */}
<section className="bg-[#F3EEE3] px-6 py-20">
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#87947A]">
        Simple & Easy
      </p>
      <h2 className="text-3xl font-bold text-[#393B32] sm:text-4xl">
        How BecheDaw Works
      </h2>
      <p className="mt-4 text-[#77766D]">
        Buying and selling pre-loved items has never been easier.
        Get started in just four simple steps.
      </p>
    </div>

    {/* Steps */}
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

      {/* Step 1 */}
      <div className="rounded-2xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9EEDD] text-[#68775D]">
          <FiUserPlus size={30} />
        </div>
        <span className="text-sm font-bold text-[#D5B45C]">STEP 01</span>
        <h3 className="mt-2 text-lg font-bold text-[#393B32]">
          Create an Account
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#77766D]">
          Sign up as a buyer or seller and become part of our community.
        </p>
      </div>

      {/* Step 2 */}
      <div className="rounded-2xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7EED6] text-[#A88B3D]">
          <FiSearch size={30} />
        </div>
        <span className="text-sm font-bold text-[#D5B45C]">STEP 02</span>
        <h3 className="mt-2 text-lg font-bold text-[#393B32]">
          Browse or List
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#77766D]">
          Discover pre-loved treasures or list your own items for sale.
        </p>
      </div>

      {/* Step 3 */}
      <div className="rounded-2xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9EEDD] text-[#68775D]">
          <FiCreditCard size={30} />
        </div>
        <span className="text-sm font-bold text-[#D5B45C]">STEP 03</span>
        <h3 className="mt-2 text-lg font-bold text-[#393B32]">
          Make a Transaction
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#77766D]">
          Connect with the seller and complete your purchase through the platform.
        </p>
      </div>

      {/* Step 4 */}
      <div className="rounded-2xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7EED6] text-[#A88B3D]">
        <FiCheckSquare size={30} />
        </div>
        <span className="text-sm font-bold text-[#D5B45C]">STEP 04</span>
        <h3 className="mt-2 text-lg font-bold text-[#393B32]">
          Receive & Review
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#77766D]">
          Receive your item and share your experience with the community.
        </p>
      </div>

    </div>
  </div>
</section>


  </main>
);




}