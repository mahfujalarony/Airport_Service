"use client";

import { Playfair_Display, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const headingFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type Booking = {
  bookingId?: string;
  planName?: string;
  planPriceUsd?: string;
  planPriceBdt?: number;
  estimatedFare?: number;
  paymentMethod?: string;
  status?: string;
  createdAt?: string;
  pickup?: string;
  dropoff?: string;
  date?: string;
  time?: string;
  passengers?: string;
  luggage?: string;
  bagWeight?: string;
  flight?: string;
  name?: string;
  phone?: string;
  email?: string;
  notes?: string;
};

const STATUS_STYLES: Record<string, string> = {
  pending:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-100",
  confirmed:
    "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-100",
  cancelled:
    "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/40 dark:bg-rose-400/10 dark:text-rose-100",
  failed:
    "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/40 dark:bg-rose-400/10 dark:text-rose-100",
};

function formatDateTime(value?: string) {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Page() {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // if (typeof window === "undefined") return;
    // const token = localStorage.getItem("token");
    // if (!token) {
    //   window.location.href = "/login";
    //   return;
    // }

    const storedPhone = localStorage.getItem("phone");
    const stored = localStorage.getItem("airport_booking");
    let storedBooking: Booking | null = null;
    if (stored) {
      try {
        storedBooking = JSON.parse(stored) as Booking;
        setBooking(storedBooking);
      } catch {
        storedBooking = null;
      }
    }

    const bookingId = storedBooking?.bookingId;
    const phone = storedBooking?.phone || storedPhone;

    if (!bookingId && !phone) {
      setLoading(false);
      return;
    }

    const query = bookingId
      ? `/api/bookings?bookingId=${encodeURIComponent(bookingId)}`
      : `/api/bookings?phone=${encodeURIComponent(String(phone))}`;

    fetch(query)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch booking");
        }
        const data = await res.json();
        setBooking(data.booking ?? storedBooking);
      })
      .catch(() => {
        setBooking(storedBooking);
      })
      .finally(() => setLoading(false));
  }, []);

  const statusKey = booking?.status?.toLowerCase() ?? "pending";
  const statusLabel =
    statusKey.charAt(0).toUpperCase() + statusKey.slice(1);
  const statusStyle = STATUS_STYLES[statusKey] ?? STATUS_STYLES.pending;

  const summaryRows = useMemo(
    () => [
      { label: "Pickup", value: booking?.pickup ?? "Not set" },
      { label: "Drop-off", value: booking?.dropoff ?? "Not set" },
      { label: "Pickup Date", value: booking?.date ?? "Not set" },
      { label: "Pickup Time", value: booking?.time ?? "Not set" },
      { label: "Passengers", value: booking?.passengers ?? "Not set" },
      { label: "Luggage", value: booking?.luggage ?? "Not set" },
      { label: "Flight No.", value: booking?.flight ?? "Not set" },
    ],
    [booking]
  );

  const detailRows = useMemo(
    () => [
      { label: "Booking ID", value: booking?.bookingId ?? "Not available" },
      { label: "Plan", value: booking?.planName ?? "Not selected" },
      {
        label: "Price",
        value: booking?.planPriceUsd
          ? `$${booking.planPriceUsd} / BDT ${booking.planPriceBdt ?? "-"}`
          : "Not set",
      },
      {
        label: "Estimated Fare",
        value: booking?.estimatedFare ? `BDT ${booking.estimatedFare}` : "Not set",
      },
      {
        label: "Payment",
        value: booking?.paymentMethod?.toUpperCase() ?? "Not set",
      },
      { label: "Created", value: formatDateTime(booking?.createdAt) },
    ],
    [booking]
  );

  const contactRows = useMemo(
    () => [
      { label: "Name", value: booking?.name ?? "Not set" },
      { label: "Phone", value: booking?.phone ?? "Not set" },
      { label: "Email", value: booking?.email ?? "Not set" },
      { label: "Bag Weight", value: booking?.bagWeight ? `${booking.bagWeight} kg` : "Not set" },
      { label: "Notes", value: booking?.notes ?? "No special notes" },
    ],
    [booking]
  );

  if (loading) {
    return (
      <main
        className={`min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white ${bodyFont.className}`}
      >
        <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6">
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-4 text-sm font-medium shadow-sm dark:border-gray-800 dark:bg-gray-900">
            Loading profile...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white ${bodyFont.className}`}
    >
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#dce7ff,_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_#1f2937,_transparent_60%)]" />
        <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-500/10" />
        <div className="absolute right-10 top-32 h-52 w-52 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10" />

        <div className="relative mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1.4fr]">
            <section className="rounded-3xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur dark:border-white/10 dark:bg-gray-900/70">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700 dark:text-sky-300">
                Passenger Profile
              </p>
              <h1
                className={`mt-3 text-4xl font-semibold leading-tight text-gray-900 dark:text-white ${headingFont.className}`}
              >
                {booking?.name ?? "Your Booking Profile"}
              </h1>
              <p className="mt-3 text-base text-gray-600 dark:text-gray-300">
                Keep your airport transfer details in one place. Review the latest booking,
                update instructions, and stay ready for pickup.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}
                >
                  Status: {statusLabel}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                  {booking?.bookingId ? "Active Booking" : "No Booking Saved"}
                </span>
              </div>

              <div className="mt-8 space-y-4">
                {detailRows.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {row.label}
                    </span>
                    <span className="text-right text-sm font-medium text-gray-800 dark:text-gray-100">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/booking"
                  className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-sky-700"
                >
                  New Booking
                </Link>
                <Link
                  href="/booking/payment"
                  className="rounded-full border border-sky-200 bg-white px-5 py-2 text-sm font-semibold text-sky-700 hover:border-sky-300 dark:border-sky-500/40 dark:bg-gray-900 dark:text-sky-200"
                >
                  Payment Status
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("phone");
                    localStorage.removeItem("airport_booking");
                    window.location.href = "/login";
                  }}
                  className="rounded-full border border-rose-200 bg-rose-50 px-5 py-2 text-sm font-semibold text-rose-700 hover:border-rose-300 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  Logout
                </button>
              </div>
            </section>

            <section className="space-y-6">
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <h2 className={`text-2xl font-semibold ${headingFont.className}`}>
                  Trip Snapshot
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Review pickup and ride details submitted during booking.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {summaryRows.map((row) => (
                    <div
                      key={row.label}
                      className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-gray-800 dark:bg-gray-950"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {row.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                        {row.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <h2 className={`text-2xl font-semibold ${headingFont.className}`}>
                  Passenger Details
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Contact info and special notes for the assigned driver.
                </p>
                <div className="mt-6 space-y-4">
                  {contactRows.map((row) => (
                    <div key={row.label} className="flex items-start justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {row.label}
                      </span>
                      <span className="text-right text-sm font-medium text-gray-900 dark:text-white">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {!booking && (
                <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
                  No saved booking found. Create a new booking to see your profile details.
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
