
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/listings" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const router = useRouter();

  // Get the current Better Auth session
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

const role = (
  user as typeof user & {
    role?: "buyer" | "seller" | "admin";
  }
)?.role;

  // Determine dashboard based on user role
  const dashboardLink =
    role === "admin"
      ? "/dashboard/admin"
      : role === "seller"
        ? "/dashboard/seller"
        : "/dashboard/buyer";

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await authClient.signOut();
      setIsMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DDD5C7] bg-[#FFFDF8]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#87947A] text-white">
            <FiShoppingBag size={21} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#393B32]">
            Beche<span className="text-[#87947A]">Daw</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#55564D] transition-colors hover:text-[#87947A]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/listings"
            aria-label="Search listings"
            className="rounded-full p-2.5 text-[#393B32] transition-colors hover:bg-[#F3EEE3]"
          >
            <FiSearch size={19} />
          </Link>

          {!isPending && (
            <>
              {user ? (
                <>
                  <Link
                    href={dashboardLink}
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#393B32] transition-colors hover:bg-[#F3EEE3]"
                  >
                    <FiUser size={17} />
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="flex items-center gap-2 rounded-full border border-[#DDD5C7] px-5 py-2.5 text-sm font-semibold text-[#393B32] transition-colors hover:bg-[#F3EEE3] disabled:opacity-50"
                  >
                    <FiLogOut size={17} />
                    {isLoggingOut ? "Logging out..." : "Log Out"}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#393B32] transition-colors hover:bg-[#F3EEE3]"
                  >
                    Log In
                  </Link>

                  <Link
                    href="/register"
                    className="rounded-full bg-[#87947A] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#727F66]"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="rounded-lg p-2 text-[#393B32] hover:bg-[#F3EEE3] lg:hidden"
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-[#DDD5C7] bg-[#FFFDF8] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-[#393B32] hover:text-[#87947A]"
              >
                {link.name}
              </Link>
            ))}

            {!isPending && (
              <div className="mt-2 flex gap-3 border-t border-[#DDD5C7] pt-4">
                {user ? (
                  <>
                    <Link
                      href={dashboardLink}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#87947A] py-2.5 text-sm font-semibold text-[#393B32]"
                    >
                      <FiUser />
                      Dashboard
                    </Link>

                    <button
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#87947A] py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      <FiLogOut />
                      {isLoggingOut ? "Logging out..." : "Log Out"}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 rounded-full border border-[#87947A] py-2.5 text-center text-sm font-semibold text-[#393B32]"
                    >
                      Log In
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 rounded-full bg-[#87947A] py-2.5 text-center text-sm font-semibold text-white"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
