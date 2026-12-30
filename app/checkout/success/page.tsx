"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiCheckCircle, FiClock, FiShoppingBag } from "react-icons/fi";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface PaymentData {
  orderId: string;
  amount: number;
  currency: string;
  stripeAmount: number;
  stripeCurrency: string;
}

export default function CheckoutSuccessPage() {
  const [status, setStatus] = useState<
    "loading" | "success" | "processing" | "error"
  >("loading");

  const [payment, setPayment] = useState<PaymentData | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    const verifyPayment = async () => {
      const sessionId = new URLSearchParams(
        window.location.search
      ).get("session_id");

      if (!sessionId) {
        setStatus("error");
        setMessage("Missing payment session information.");
        return;
      }

      try {
        // Retry briefly in case Stripe is still processing
        for (let attempt = 0; attempt < 10; attempt++) {
          const response = await fetch(
            `${API_URL}/api/payments/verify-session?session_id=${encodeURIComponent(sessionId)}`,
            {
              method: "GET",
              credentials: "include",
            }
          );

          const result = await response.json();

          if (!response.ok) {
            throw new Error(
              result.message || "Payment verification failed."
            );
          }

          if (cancelled) return;

          if (result.paid) {
            setPayment(result.data);
            setStatus("success");
            return;
          }

          setStatus("processing");

          if (attempt < 9) {
            await new Promise((resolve) => setTimeout(resolve, 3000));
          }
        }

        if (!cancelled) {
          setStatus("processing");
          setMessage(
            "Your payment is taking longer than expected. Please check your orders shortly."
          );
        }
      } catch (error) {
        if (!cancelled) {
          setStatus("error");
          setMessage(
            error instanceof Error
              ? error.message
              : "Unable to verify your payment."
          );
        }
      }
    };

    verifyPayment();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F6F0] px-5 py-12">
      <div className="w-full max-w-xl rounded-3xl bg-[#FFFDF8] p-8 text-center shadow-sm sm:p-12">

        {status === "loading" && (
          <>
            <span className="loading loading-spinner loading-lg text-[#87947A]" />
            <h1 className="mt-6 text-2xl font-bold text-[#393B32]">
              Verifying your payment
            </h1>
            <p className="mt-3 text-[#77766D]">
              Please wait while we confirm your transaction with Stripe.
            </p>
          </>
        )}

        {status === "success" && payment && (
          <>
            <FiCheckCircle
              size={76}
              className="mx-auto text-[#87947A]"
            />

            <h1 className="mt-6 text-3xl font-bold text-[#393B32]">
              Payment Successful!
            </h1>

            <p className="mt-3 text-[#77766D]">
              Thank you for shopping with BecheDaw. Your order has been
              confirmed.
            </p>

            <div className="my-8 rounded-2xl bg-[#F3EEE3] p-6 text-left">
              <div className="flex justify-between gap-4 border-b border-[#E9DDCC] pb-4">
                <span className="text-sm text-[#77766D]">
                  Order ID
                </span>
                <span className="max-w-[65%] break-all text-right text-sm font-semibold text-[#393B32]">
                  {payment.orderId}
                </span>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="text-sm text-[#77766D]">
                  Amount paid
                </span>
                <span className="font-bold text-[#393B32]">
                  ৳{payment.amount.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-sm text-[#77766D]">
                  Stripe payment
                </span>
                <span className="font-semibold text-[#393B32]">
                  ${payment.stripeAmount.toFixed(2)} USD
                </span>
              </div>

              <div className="mt-4 flex justify-between border-t border-[#E9DDCC] pt-4">
                <span className="text-sm text-[#77766D]">
                  Payment status
                </span>
                <span className="font-semibold text-[#68775D]">
                  Paid
                </span>
              </div>
            </div>

            <Link
              href="/dashboard/buyer/orders"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#87947A] px-6 py-4 font-bold text-white transition hover:bg-[#68775D]"
            >
              <FiShoppingBag />
              View My Orders
            </Link>

            <Link
              href="/listings"
              className="mt-4 inline-block text-sm font-semibold text-[#68775D] hover:underline"
            >
              Continue Shopping
            </Link>
          </>
        )}

        {status === "processing" && (
          <>
            <FiClock size={76} className="mx-auto text-[#D5B45C]" />

            <h1 className="mt-6 text-2xl font-bold text-[#393B32]">
              Payment Processing
            </h1>

            <p className="mt-3 text-[#77766D]">
              {message ||
                "Your payment is being confirmed. Please wait."}
            </p>

            <Link
              href="/dashboard/buyer/orders"
              className="mt-8 inline-block rounded-xl bg-[#87947A] px-6 py-3 font-semibold text-white"
            >
              Check My Orders
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-3xl text-red-500">
              !
            </div>

            <h1 className="mt-6 text-2xl font-bold text-[#393B32]">
              Unable to Verify Payment
            </h1>

            <p className="mt-3 text-[#77766D]">
              {message}
            </p>

            <Link
              href="/dashboard/buyer/orders"
              className="mt-8 inline-block rounded-xl bg-[#87947A] px-6 py-3 font-semibold text-white"
            >
              Check My Orders
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
