"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const router = useRouter();

  const [form, setForm] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: "1",
    luggage: "1",
    bagWeight: "",
    flight: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const bookingId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `BK-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const bookingData = {
      ...form,
      bookingId,
      estimatedFare: 0,
      paymentMethod: "sslcommerz",
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("airport_booking", JSON.stringify(bookingData));

    router.push("/booking/payment");
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-5xl px-4 py-12">

        {/* Title */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold">Book Your Airport Ride</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Fill in your trip details to continue with payment.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-2xl border border-gray-200 p-8 shadow-sm dark:border-gray-800"
        >

          {/* Trip locations */}
          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Pickup Location
              </label>
              <input
                name="pickup"
                required
                value={form.pickup}
                onChange={handleChange}
                type="text"
                placeholder="Enter pickup location"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Drop-off Location
              </label>
              <input
                name="dropoff"
                required
                value={form.dropoff}
                onChange={handleChange}
                type="text"
                placeholder="Enter drop-off location"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>
          </div>

          {/* Date time */}
          <div className="grid gap-6 md:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Pickup Date
              </label>
              <input
                name="date"
                value={form.date}
                onChange={handleChange}
                type="date"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Pickup Time
              </label>
              <input
                name="time"
                value={form.time}
                onChange={handleChange}
                type="time"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Passengers
              </label>
              <select
                name="passengers"
                value={form.passengers}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5">5+</option>
              </select>
            </div>
          </div>

          {/* luggage */}
          <div className="grid gap-6 md:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Luggage Count
              </label>
              <select
                name="luggage"
                value={form.luggage}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              >
                <option value="1">1 Bag</option>
                <option value="2">2 Bags</option>
                <option value="3">3 Bags</option>
                <option value="4">4+</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Total Bag Weight (kg)
              </label>
              <input
                name="bagWeight"
                value={form.bagWeight}
                onChange={handleChange}
                type="number"
                placeholder="e.g. 25"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Flight Number
              </label>
              <input
                name="flight"
                value={form.flight}
                onChange={handleChange}
                type="text"
                placeholder="BG147"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>
          </div>

          {/* Passenger info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Passenger Information
            </h3>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>
                <input
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="+8801XXXXXXXXX"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="example@email.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>

            </div>
          </div>

          {/* notes */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Special Notes
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Driver instructions or special requests"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
            />
          </div>

          {/* submit */}
          <div className="border-t pt-6 dark:border-gray-800">
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Continue to Payment
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}
