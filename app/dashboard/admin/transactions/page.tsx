
"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Transaction {
  _id: string;
  orderId?: string;
  transactionId?: string;
  amount?: number;
  currency?: string;
  usdAmount?: number;
  stripeAmountCents?: number;
  stripeCurrency?: string;
  exchangeRate?: number;
  paymentStatus?: string;
  createdAt: string;
  buyerName?: string;
  buyerEmail?: string;
}

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        setLoading(true);
        setError("");

        const query =
          status === "all" ? "" : `?status=${status}`;

        const response = await fetch(
          `${API_URL}/api/admin/transactions${query}`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch transactions."
          );
        }

        setTransactions(data.transactions || []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, [status]);

  const filteredTransactions = transactions.filter((transaction) => {
    const searchText = search.toLowerCase();

    return (
      transaction.transactionId?.toLowerCase().includes(searchText) ||
      transaction.orderId?.toLowerCase().includes(searchText) ||
      transaction.buyerName?.toLowerCase().includes(searchText) ||
      transaction.buyerEmail?.toLowerCase().includes(searchText)
    );
  });

  const paidTransactions = transactions.filter(
    (transaction) => transaction.paymentStatus === "paid"
  );

  const totalRevenue = paidTransactions.reduce(
    (total, transaction) => total + (transaction.amount || 0),
    0
  );

  const formatStatus = (value?: string) => {
    if (!value) return "Unknown";

    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const formatUSD = (transaction: Transaction) => {
    if (transaction.usdAmount !== undefined) {
      return `$${transaction.usdAmount.toFixed(2)}`;
    }

    if (transaction.stripeAmountCents !== undefined) {
      return `$${(transaction.stripeAmountCents / 100).toFixed(2)}`;
    }

    return "N/A";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#393B32]">
          Manage Transactions
        </h1>
        <p className="mt-1 text-sm text-[#77766D]">
          View payment records and monitor marketplace revenue.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
          <p className="text-sm text-[#77766D]">
            Total Transactions
          </p>
          <p className="mt-2 text-2xl font-bold text-[#393B32]">
            {transactions.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
          <p className="text-sm text-[#77766D]">
            Successful Payments
          </p>
          <p className="mt-2 text-2xl font-bold text-[#393B32]">
            {paidTransactions.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-5">
          <p className="text-sm text-[#77766D]">
            Total Paid Amount
          </p>
          <p className="mt-2 text-2xl font-bold text-[#393B32]">
            ৳{totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          placeholder="Search transaction, order or buyer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32] outline-none focus:border-[#87947A]"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-[#D8CEBD] bg-[#FFFDF8] px-4 py-2 text-[#393B32]"
        >
          <option value="all">All Payment Statuses</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-[#77766D]">
          Loading transactions...
        </p>
      ) : filteredTransactions.length === 0 ? (
        <p className="rounded-xl bg-[#FFFDF8] p-8 text-center text-[#77766D]">
          No transactions found.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E9DDCC] bg-[#FFFDF8]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3EEE3] text-[#393B32]">
              <tr>
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Order ID</th>
                <th className="p-4">Buyer</th>
                <th className="p-4">Amount (BDT)</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction._id}
                  className="border-t border-[#E9DDCC]"
                >
                  <td className="p-4 font-medium text-[#393B32]">
                    {transaction.transactionId
                      ? transaction.transactionId.slice(-10)
                      : "N/A"}
                  </td>

                  <td className="p-4">
                    {transaction.orderId
                      ? transaction.orderId.slice(-8)
                      : "N/A"}
                  </td>

                  <td className="p-4">
                    <p>{transaction.buyerName || "Unknown"}</p>
                    <p className="text-xs text-[#77766D]">
                      {transaction.buyerEmail || ""}
                    </p>
                  </td>

                  <td className="p-4 font-medium">
                    ৳{(transaction.amount || 0).toLocaleString()}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-[#F3EEE3] px-3 py-1 text-xs text-[#393B32]">
                      {formatStatus(transaction.paymentStatus)}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => setSelectedTransaction(transaction)}
                      className="text-[#687A5C] hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedTransaction && (
        <div className="rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#393B32]">
              Transaction Details
            </h2>

            <button
              onClick={() => setSelectedTransaction(null)}
              className="text-sm text-[#77766D] hover:underline"
            >
              Close
            </button>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-[#393B32] md:grid-cols-2">
            <p>
              <strong>Transaction ID:</strong>{" "}
              {selectedTransaction.transactionId || "N/A"}
            </p>

            <p>
              <strong>Order ID:</strong>{" "}
              {selectedTransaction.orderId || "N/A"}
            </p>

            <p>
              <strong>Buyer:</strong>{" "}
              {selectedTransaction.buyerName || "Unknown"}
            </p>

            <p>
              <strong>Buyer Email:</strong>{" "}
              {selectedTransaction.buyerEmail || "N/A"}
            </p>

            <p>
              <strong>BDT Amount:</strong> ৳
              {(selectedTransaction.amount || 0).toLocaleString()}
            </p>

            <p>
              <strong>USD Amount:</strong>{" "}
              {formatUSD(selectedTransaction)}
            </p>

            <p>
              <strong>Exchange Rate:</strong>{" "}
              {selectedTransaction.exchangeRate
                ? `1 USD = ৳${selectedTransaction.exchangeRate}`
                : "N/A"}
            </p>

            <p>
              <strong>Payment Status:</strong>{" "}
              {formatStatus(selectedTransaction.paymentStatus)}
            </p>

            <p className="md:col-span-2">
              <strong>Date:</strong>{" "}
              {new Date(selectedTransaction.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
