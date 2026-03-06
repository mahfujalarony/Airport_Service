"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type BookingData = {
  bookingId: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
};

export default function SuccessPage() {
  const [booking, setBooking] = useState<BookingData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("airport_booking");
    if (saved) {
      const parsed = JSON.parse(saved);
      parsed.status = "paid";
      localStorage.setItem("airport_booking", JSON.stringify(parsed));
      setBooking(parsed);
    }
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="w-full max-w-3xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-3xl dark:bg-green-950/40">
            ✓
          </div>

          <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
            Payment Successful
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Your airport ride booking has been confirmed successfully.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-gray-50 p-6 dark:bg-gray-950">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Booking ID
              </p>
              <p className="font-semibold">{booking?.bookingId || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Status
              </p>
              <p className="font-semibold text-green-600 dark:text-green-400">
                Confirmed
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Passenger
              </p>
              <p className="font-semibold">{booking?.name || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Phone
              </p>
              <p className="font-semibold">{booking?.phone || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">From</p>
              <p className="font-semibold">{booking?.pickup || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">To</p>
              <p className="font-semibold">{booking?.dropoff || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
              <p className="font-semibold">{booking?.date || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Time</p>
              <p className="font-semibold">{booking?.time || "N/A"}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 p-5 dark:border-gray-800">
          <h2 className="text-lg font-semibold">What happens next?</h2>
          <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>• Our team will review and process your booking.</p>
            <p>• Driver details will be shared before pickup time.</p>
            <p>• Keep your phone active for booking updates.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Back to Home
          </Link>

          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            Book Another Ride
          </Link>
        </div>
      </div>
    </main>
  );
}