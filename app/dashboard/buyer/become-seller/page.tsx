"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Application {
  _id: string;
  businessName: string;
  businessDescription: string;
  nidPassportNumber: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export default function BecomeSellerPage() {
  const [application, setApplication] = useState<Application | null>(null);

  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [nidPassportNumber, setNidPassportNumber] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadApplication = async () => {
      try {
        const response = await fetch(`${API_URL}/api/seller-applications`, {
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load application.");
        }

        setApplication(result.application);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadApplication();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/seller-applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          businessName,
          businessDescription,
          nidPassportNumber,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit application.");
      }

      setApplication(result.application);
      setMessage("Your seller application has been submitted successfully!");

      setBusinessName("");
      setBusinessDescription("");
      setNidPassportNumber("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-[#77766D]">
        Loading...
      </div>
    );
  }

  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#87947A]">
          Seller Program
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#393B32]">
          Become a Seller
        </h1>

        <p className="mt-3 text-[#77766D]">
          Have products to sell? Apply to become a BecheDaw seller and
          start reaching more customers.
        </p>
      </div>

      {message && (
        <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {application &&
      (application.status === "pending" ||
        application.status === "approved") ? (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#393B32]">
              Your Application
            </h2>

            <span
              className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${
                statusStyles[application.status]
              }`}
            >
              {application.status}
            </span>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm text-[#77766D]">Business Name</p>
              <p className="mt-1 font-semibold text-[#393B32]">
                {application.businessName}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">
                Business Description
              </p>
              <p className="mt-1 text-[#393B32]">
                {application.businessDescription}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77766D]">Submitted On</p>
              <p className="mt-1 text-[#393B32]">
                {new Date(application.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {application.status === "pending" && (
            <p className="mt-6 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
              Your application is waiting for admin review. You will be
              able to access seller features after approval.
            </p>
          )}

          {application.status === "approved" && (
            <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-800">
              Congratulations! Your seller application has been approved.
            </p>
          )}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-[#393B32]">
            Seller Application Form
          </h2>

          {application?.status === "rejected" && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
              Your previous application was rejected. You can submit
              another application below.
            </div>
          )}

          <div>
            <label
              htmlFor="businessName"
              className="mb-2 block text-sm font-medium text-[#393B32]"
            >
              Business Name
            </label>

            <input
              id="businessName"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Enter your business name"
              required
              className="w-full rounded-lg border border-[#E9DDCC] bg-white px-4 py-3 text-[#393B32] outline-none focus:border-[#87947A]"
            />
          </div>

          <div>
            <label
              htmlFor="businessDescription"
              className="mb-2 block text-sm font-medium text-[#393B32]"
            >
              Business Description
            </label>

            <textarea
              id="businessDescription"
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              placeholder="Tell us about the products you plan to sell..."
              rows={4}
              required
              className="w-full rounded-lg border border-[#E9DDCC] bg-white px-4 py-3 text-[#393B32] outline-none focus:border-[#87947A]"
            />
          </div>

          <div>
            <label
              htmlFor="nidPassportNumber"
              className="mb-2 block text-sm font-medium text-[#393B32]"
            >
              NID / Passport Number
            </label>

            <input
              id="nidPassportNumber"
              type="text"
              value={nidPassportNumber}
              onChange={(e) => setNidPassportNumber(e.target.value)}
              placeholder="Enter your NID or passport number"
              required
              className="w-full rounded-lg border border-[#E9DDCC] bg-white px-4 py-3 text-[#393B32] outline-none focus:border-[#87947A]"
            />

            <p className="mt-2 text-xs text-[#77766D]">
              This information will only be used for seller application
              verification. Keep it private.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#87947A] px-6 py-3 font-semibold text-white transition hover:bg-[#737F67] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      )}
    </div>
  );
}