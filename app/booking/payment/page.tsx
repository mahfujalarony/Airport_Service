"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type BookingData = {
  bookingId: string;
  planId?: string;
  planName?: string;
  planPriceUsd?: string;
  planPriceBdt?: number;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  passengers: string;
  luggage: string;
  bagWeight: string;
  flight: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  estimatedFare: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
};

export default function PaymentPage() {
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("airport_booking");
    if (saved) {
      setBooking(JSON.parse(saved));
    }
  }, []);

  const extraCharge = useMemo(() => {
    if (!booking?.bagWeight) return 0;
    const weight = Number(booking.bagWeight);
    return weight > 20 ? 300 : 0;
  }, [booking]);

  const serviceCharge = 100;
  const total = (booking?.estimatedFare || 0) + extraCharge + serviceCharge;

  const handlePayment = async () => {
    if (!booking) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/payments/sslcommerz/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          booking,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.url) {
        throw new Error(data?.message || "Failed to initiate payment.");
      }

      window.location.href = data.url;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      setSubmitting(false);
    }
  };

  if (!booking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-4 text-gray-900 dark:bg-gray-950 dark:text-white">
        <div className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h1 className="text-2xl font-bold">No booking data found</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Please complete your booking form first.
          </p>
          <Link
            href="/booking"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Go to Booking
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-10 text-center">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
            Payment
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Review & Pay
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 dark:text-gray-400 sm:text-base">
            Review your booking details and continue to SSLCommerz payment.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <div className="flex flex-col gap-3 border-b border-gray-200 pb-6 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Booking Summary</h2>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Booking ID: {booking.bookingId}
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                  Pending Payment
                </span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl bg-gray-50 p-5 dark:bg-gray-950">
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    Trip Details
                  </h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">From</p>
                      <p className="font-medium">{booking.pickup}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">To</p>
                      <p className="font-medium">{booking.dropoff}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Date</p>
                      <p className="font-medium">{booking.date}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Time</p>
                      <p className="font-medium">{booking.time}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Flight
                      </p>
                      <p className="font-medium">
                        {booking.flight || "Not provided"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-gray-50 p-5 dark:bg-gray-950">
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    Passenger Details
                  </h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Name</p>
                      <p className="font-medium">{booking.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="font-medium">{booking.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Email</p>
                      <p className="font-medium">
                        {booking.email || "Not provided"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Passengers
                      </p>
                      <p className="font-medium">{booking.passengers}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gray-50 p-5 dark:bg-gray-950">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Luggage & Notes
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Luggage Count
                    </p>
                    <p className="font-medium">{booking.luggage} Bag(s)</p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Total Weight
                    </p>
                    <p className="font-medium">
                      {booking.bagWeight || "0"} kg
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Notes
                    </p>
                    <p className="font-medium">
                      {booking.notes || "No extra notes"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  Edit Booking
                </Link>

                <button
                  onClick={handlePayment}
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Redirecting..." : "Pay with SSLCommerz"}
                </button>
              </div>

              {error ? (
                <p className="mt-3 text-sm text-red-600 dark:text-red-400">
                  {error}
                </p>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <h3 className="text-xl font-semibold">Payment Summary</h3>

                <div className="mt-6 space-y-4 text-sm">
                  {booking.planName ? (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-gray-500 dark:text-gray-400">
                        Plan
                      </span>
                      <span className="font-medium">{booking.planName}</span>
                    </div>
                  ) : null}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-gray-500 dark:text-gray-400">
                      Base Fare
                    </span>
                    <span className="font-medium">৳{booking.estimatedFare}</span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-gray-500 dark:text-gray-400">
                      Heavy Bag Charge
                    </span>
                    <span className="font-medium">৳{extraCharge}</span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-gray-500 dark:text-gray-400">
                      Service Charge
                    </span>
                    <span className="font-medium">৳{serviceCharge}</span>
                  </div>
                </div>

                <div className="my-6 border-t border-gray-200 dark:border-gray-800" />

                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold">Total</span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    ৳{total}
                  </span>
                </div>

                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                  You will be redirected to SSLCommerz to complete the payment
                  securely.
                </p>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <h3 className="text-lg font-semibold">Need Help?</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Contact our support team if you face any issue during payment.
                </p>

                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Phone:</span> +880 1XXX-XXXXXX
                  </p>
                  <p>
                    <span className="font-medium">Email:</span> support@example.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
