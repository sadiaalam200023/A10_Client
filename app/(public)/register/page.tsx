
"use client";
import { toast } from "react-toastify";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accountType, setAccountType] = useState<"buyer" | "seller">("buyer");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setError("");

  if (password !== confirmPassword) {
    toast.error("Passwords do not match!");
    return;
  }

  setLoading(true);

  try {
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      accountType,
    } as Parameters<typeof authClient.signUp.email>[0]);

    if (error) {
      toast.error(error.message || "Registration failed!");
      return;
    }

    toast.success("Account created successfully!");

    setTimeout(() => {
      if (accountType === "seller") {
        router.push("/seller-pending");
      } else {
        router.push("/dashboard/buyer");
      }

      router.refresh();
    }, 1000);
  } catch {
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
            Create an account
          </h1>
          <p className="mt-2 text-sm text-[#75695B]">
            Join BecheDaw and start buying or selling.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#302820]">
              Full name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-lg border border-[#E9DDCC] px-4 py-3 outline-none focus:border-[#A6AD85]"
            />
          </div>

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
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-[#E9DDCC] px-4 py-3 outline-none focus:border-[#A6AD85]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#302820]">
              Confirm password
            </label>
            <input
              required
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="w-full rounded-lg border border-[#E9DDCC] px-4 py-3 outline-none focus:border-[#A6AD85]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#302820]">
              I want to
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccountType("buyer")}
                className={`rounded-lg border p-3 font-medium transition ${
                  accountType === "buyer"
                    ? "border-[#A6AD85] bg-[#EAF0E2] text-[#302820]"
                    : "border-[#E9DDCC] text-[#75695B]"
                }`}
              >
                Buy
              </button>

              <button
                type="button"
                onClick={() => setAccountType("seller")}
                className={`rounded-lg border p-3 font-medium transition ${
                  accountType === "seller"
                    ? "border-[#A6AD85] bg-[#EAF0E2] text-[#302820]"
                    : "border-[#E9DDCC] text-[#75695B]"
                }`}
              >
                Sell
              </button>
            </div>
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
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#75695B]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#68764D] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
