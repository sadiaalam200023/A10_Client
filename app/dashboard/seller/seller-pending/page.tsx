
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function SellerPendingPage() {
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch(`${API_URL}/api/seller/status`, {
          credentials: "include",
        });

        const data = await response.json();

        if (response.ok) {
          setStatus(data.sellerStatus || "pending");
        }
      } catch (error) {
        console.error("Failed to check seller status:", error);
      } finally {
        setLoading(false);
      }
    };

    checkStatus();
  }, []);

  if (loading) {
    return (
      <div className="py-16 text-center text-[#77766D]">
        Checking your application status...
      </div>
    );
  }

  const isRejected = status === "rejected";

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-2xl border border-[#E9DDCC] bg-[#FFFDF8] p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EEE3] text-3xl">
          {isRejected ? "!" : "⏳"}
        </div>

        <h1 className="text-2xl font-bold text-[#393B32]">
          {isRejected
            ? "Application Not Approved"
            : "Your Application Is Under Review"}
        </h1>

        <p className="mt-4 leading-7 text-[#77766D]">
          {isRejected
            ? "Unfortunately, your seller application was not approved. You can review your application and contact our support team if you need assistance."
            : "Thank you for applying to become a seller on BecheDaw! Our admin team is reviewing your application. You will be able to access your seller dashboard once your application is approved."}
        </p>

        <div className="mt-6 rounded-xl bg-[#F3EEE3] p-4">
          <p className="text-sm text-[#77766D]">Application status</p>
          <p className={`mt-1 font-semibold ${isRejected ? "text-red-600" : "text-[#9A792D]"}`}>
            {isRejected ? "Rejected" : "Pending Approval"}
          </p>
        </div>

        <Link
          href="/dashboard/buyer"
          className="mt-7 inline-block rounded-lg bg-[#87947A] px-6 py-3 font-medium text-white transition hover:bg-[#707E64]"
        >
          Back to Buyer Dashboard
        </Link>
      </div>
    </div>
  );
}
