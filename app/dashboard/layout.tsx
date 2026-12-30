
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  FiHome,
  FiShoppingBag,
  FiStar,
  FiUser,
  FiCheckCircle,
  FiUsers,
  FiPackage,
  FiGrid,
  FiMenu,
  FiX,
  FiLogOut,
  FiArrowLeft,
} from "react-icons/fi";

const buyerLinks = [
  { name: "Overview", href: "/dashboard/buyer", icon: FiHome },
  { name: "My Orders", href: "/dashboard/buyer/orders", icon: FiShoppingBag },
  { name: "My Reviews", href: "/dashboard/buyer/reviews", icon: FiStar },
  { name: "Become a Seller", href: "/dashboard/buyer/become-seller", icon: FiCheckCircle },
  { name: "My Profile", href: "/dashboard/buyer/profile", icon: FiUser },
];

const sellerLinks = [
  { name: "Overview", href: "/dashboard/seller", icon: FiHome },
  { name: "My Listings", href: "/dashboard/seller/listings", icon: FiPackage },
  { name: "Add Listing", href: "/dashboard/seller/add-listing", icon: FiCheckCircle },
  { name: "Orders", href: "/dashboard/seller/orders", icon: FiShoppingBag },
  { name: "My Profile", href: "/dashboard/seller/profile", icon: FiUser },
];

const adminLinks = [
  { name: "Overview", href: "/dashboard/admin", icon: FiHome },
  { name: "Manage Users", href: "/dashboard/admin/users", icon: FiUsers },
  { name: "Manage Listings", href: "/dashboard/admin/listings", icon: FiPackage },
  { name: "Categories", href: "/dashboard/admin/categories", icon: FiGrid },
  { name: "Orders", href: "/dashboard/admin/orders", icon: FiShoppingBag },
  { name: "Seller Applications", href: "/dashboard/admin/seller-applications", icon: FiCheckCircle },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user as
    | { name?: string; email?: string; image?: string; role?: string }
    | undefined;

  const role = user?.role;

  const links =
    role === "admin"
      ? adminLinks
      : role === "seller"
        ? sellerLinks
        : buyerLinks;

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3EEE3]">
        <span className="loading loading-spinner loading-lg text-[#87947A]" />
      </div>
    );
  }
  if (!session) {
  router.replace("/login");
  return null;
}

if (!role || !["buyer", "seller", "admin"].includes(role)) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      Invalid account role.
    </div>
  );
}

  return (
    <div className="min-h-screen bg-[#F8F6F0] lg:flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E9DDCC] bg-[#FFFDF8] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-[#E9DDCC] px-6">
          <Link href="/" className="text-2xl font-bold text-[#393B32]">
            BecheDaw<span className="text-[#D5B45C]">.</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-[#393B32] hover:bg-[#F3EEE3] lg:hidden"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* User Information */}
        <div className="border-b border-[#E9DDCC] p-5">
          <div className="flex items-center gap-3">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.name || "User"}
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E9EEDD] font-bold text-[#68775D]">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate font-semibold text-[#393B32]">
                {user?.name || "User"}
              </p>
              <p className="truncate text-xs capitalize text-[#87947A]">
                {role} Account
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[#A19D91]">
            Dashboard Menu
          </p>

          {links.map((link) => {
            const Icon = link.icon;
            const isActive =
              pathname === link.href ||
              (link.href !== `/dashboard/${role === "buyer" ? "buyer" : role}` &&
                pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#E9EEDD] text-[#526047]"
                    : "text-[#77766D] hover:bg-[#F3EEE3] hover:text-[#393B32]"
                }`}
              >
                <Icon size={19} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Links */}
        <div className="space-y-2 border-t border-[#E9DDCC] p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#77766D] transition hover:bg-[#F3EEE3]"
          >
            <FiArrowLeft size={19} />
            Back to Marketplace
          </Link>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"
          >
            <FiLogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="min-w-0 flex-1">

        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E9DDCC] bg-[#FFFDF8] px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#393B32] hover:bg-[#F3EEE3] lg:hidden"
            >
              <FiMenu size={23} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-[#393B32]">
                {links.find((link) => link.href === pathname)?.name || "Dashboard"}
              </h1>
              <p className="hidden text-xs text-[#99958A] sm:block">
                Welcome back, {user?.name || "User"}!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.name || "Profile"}
                className="h-10 w-10 rounded-full border border-[#E9DDCC] object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9EEDD] font-semibold text-[#68775D]">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-[#393B32]">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-[#99958A]">{user?.email}</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
