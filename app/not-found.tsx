
import Link from "next/link";
import { FiHome, FiSearch } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3EEE3] px-6 py-16">
      <div className="w-full max-w-xl text-center">

        {/* 404 Illustration */}
        <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-[#DDD5C7]">
          <span className="text-7xl font-extrabold tracking-tighter text-[#87947A]">
            404
          </span>

          <span className="absolute -right-2 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#D5B45C] text-2xl">
            ?
          </span>
        </div>

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#87947A]">
          Oops! Lost your way?
        </p>

        <h1 className="text-3xl font-bold text-[#393B32] sm:text-4xl">
          This page has found a new home.
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#77786D]">
          The page you are looking for doesnot exist or may have been moved.
          But donot worry, theres plenty more to discover on Bechedaw!
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#87947A] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#727F66]"
          >
            <FiHome />
            Back to Home
          </Link>

          <Link
            href="/listings"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#87947A] px-7 py-3 font-semibold text-[#393B32] transition-colors hover:bg-[#E6E9E0]"
          >
            <FiSearch />
            Explore Listings
          </Link>
        </div>

        <p className="mt-10 text-sm text-[#929187]">
          Good things deserve a second home.
        </p>
      </div>
    </main>
  );
}
