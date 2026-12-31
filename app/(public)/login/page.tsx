
"use client";
import { toast } from "react-toastify";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

 
const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const { data, error } = await authClient.signIn.email({
      email,
      password,
    });

    if (error || !data?.user) {
      toast.error(error?.message || "Invalid email or password!");
      return;
    }

    // Verify that the session cookie works after login.
    const sessionResult = await authClient.getSession();

    if (!sessionResult.data?.user) {
      toast.error("Login succeeded, but your session was not saved. Please try again.");
      return;
    }

    toast.success("Welcome back!");

    const user = sessionResult.data.user as typeof sessionResult.data.user & {
      role?: string;
      sellerStatus?: string;
    };

    if (user.role === "admin") {
      router.replace("/dashboard/admin");
    } else if (user.role === "seller") {
      if (user.sellerStatus === "approved") {
        router.replace("/dashboard/seller");
      } else {
        router.replace("/seller-pending");
      }
    } else {
      router.replace("/dashboard/buyer");
    }

    router.refresh();

  } catch (error) {
    console.error("Login error:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-[#FFF8EC] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-[#E9DDCC]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#302820]">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-[#75695B]">
            Sign in to continue to BecheDaw.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#302820]">
              Email address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#E9DDCC] px-4 py-3 outline-none focus:border-[#A6AD85]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#302820]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#E9DDCC] px-4 py-3 outline-none focus:border-[#A6AD85]"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#A6AD85] py-3 font-semibold text-[#302820] transition hover:bg-[#929B70] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#75695B]">
          Dont have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#68764D] hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}
