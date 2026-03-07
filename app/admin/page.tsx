"use client";

import { useEffect, useMemo, useState } from "react";

type Booking = {
  id?: string;
  bookingId?: string;
  name?: string;
  phone?: string;
  pickup?: string;
  dropoff?: string;
  date?: string;
  time?: string;
  status?: string;
  createdAt?: string;
  planName?: string;
  estimatedFare?: number;
};

export default function Page() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/bookings", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Failed to load bookings.");
      }
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const summary = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const failed = bookings.filter((b) => b.status === "failed").length;
    return { total, pending, confirmed, failed };
  }, [bookings]);

  const handleDelete = async (bookingId?: string) => {
    if (!bookingId) return;
    const ok = window.confirm("Delete this booking permanently?");
    if (!ok) return;

    setDeletingId(bookingId);
    try {
      const res = await fetch(
        `/api/admin/bookings?bookingId=${encodeURIComponent(bookingId)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Failed to delete booking.");
      }
      setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-300">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-semibold">Bookings Manager</h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              View the latest bookings and delete incorrect entries.
            </p>
          </div>
          <button
            onClick={loadBookings}
            className="rounded-full border border-sky-200 px-5 py-2 text-sm font-semibold text-sky-700 hover:border-sky-300 dark:border-sky-500/40 dark:text-sky-200"
          >
            Refresh
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Total
            </p>
            <p className="mt-2 text-2xl font-semibold">{summary.total}</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm dark:border-amber-400/30 dark:bg-amber-500/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200">
              Pending
            </p>
            <p className="mt-2 text-2xl font-semibold text-amber-800 dark:text-amber-100">
              {summary.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm dark:border-emerald-400/30 dark:bg-emerald-500/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-200">
              Confirmed
            </p>
            <p className="mt-2 text-2xl font-semibold text-emerald-800 dark:text-emerald-100">
              {summary.confirmed}
            </p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 shadow-sm dark:border-rose-400/30 dark:bg-rose-500/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-200">
              Failed
            </p>
            <p className="mt-2 text-2xl font-semibold text-rose-800 dark:text-rose-100">
              {summary.failed}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
            <h2 className="text-lg font-semibold">Latest Bookings</h2>
            {loading ? (
              <span className="text-sm text-gray-500">Loading...</span>
            ) : null}
          </div>

          {error ? (
            <div className="px-6 py-4 text-sm text-rose-600 dark:text-rose-300">
              {error}
            </div>
          ) : null}

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-950 dark:text-gray-400">
                <tr>
                  <th className="px-6 py-3">Booking ID</th>
                  <th className="px-6 py-3">Passenger</th>
                  <th className="px-6 py-3">Trip</th>
                  <th className="px-6 py-3">Plan</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Created</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {!loading && bookings.length === 0 ? (
                  <tr>
                    <td className="px-6 py-8 text-sm text-gray-500" colSpan={7}>
                      No bookings found.
                    </td>
                  </tr>
                ) : null}
                {bookings.map((booking) => (
                  <tr
                    key={booking.id ?? booking.bookingId}
                    className="border-t border-gray-100 dark:border-gray-800"
                  >
                    <td className="px-6 py-4 font-medium">
                      {booking.bookingId ?? "-"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">
                        {booking.name ?? "Unknown"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {booking.phone ?? "-"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">
                        {booking.pickup ?? "-"} → {booking.dropoff ?? "-"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {booking.date ?? "-"} {booking.time ?? ""}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{booking.planName ?? "-"}</div>
                      <div className="text-xs text-gray-500">
                        Fare: {booking.estimatedFare ?? "-"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full border border-gray-200 px-2 py-1 text-xs font-semibold text-gray-600 dark:border-gray-700 dark:text-gray-300">
                        {booking.status ?? "pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {booking.createdAt
                        ? new Date(booking.createdAt).toLocaleString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(booking.bookingId)}
                        disabled={deletingId === booking.bookingId}
                        className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 hover:border-rose-300 disabled:cursor-not-allowed disabled:opacity-70 dark:border-rose-500/40 dark:text-rose-300"
                      >
                        {deletingId === booking.bookingId ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
