"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

const PLANS = [
  {
    id: "silver",
    name: "Silver",
    priceUsd: "4.99",
    priceBdt: 500,
    note: "Basic assistance",
  },
  {
    id: "gold",
    name: "Gold",
    priceUsd: "8.99",
    priceBdt: 1000,
    note: "Most popular",
  },
  {
    id: "platinum",
    name: "Platinum",
    priceUsd: "12.99",
    priceBdt: 1500,
    note: "For foreigner service",
  },
];

export default function BookingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const priceParam = searchParams.get("price");

  const [form, setForm] = useState({
    planId: "",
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
  const [planError, setPlanError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectedPlan = useMemo(
    () => PLANS.find((plan) => plan.id === form.planId),
    [form.planId]
  );

  useEffect(() => {
    const fromPlan =
      planParam && PLANS.find((plan) => plan.id === planParam.toLowerCase());
    const fromPrice =
      !fromPlan && priceParam
        ? PLANS.find((plan) => plan.priceUsd === priceParam)
        : undefined;
    const match = fromPlan || fromPrice;
    if (!match) return;
    setForm((prev) =>
      prev.planId === match.id ? prev : { ...prev, planId: match.id }
    );
    setPlanError("");

    const isBookingData = localStorage.getItem("airport_booking");
    if (isBookingData) {
      setForm((prev) => {
        try {
          const data = JSON.parse(isBookingData);
          if (data && typeof data === "object") {
            return { ...prev, ...data };
          }
        } catch {
          console.log("error");
        }
        return prev;
      });
    }
  }, [planParam, priceParam]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    if (e.target.name === "planId") {
      setPlanError("");
    }
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPlan) {
      setPlanError("Please select a plan.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    const bookingId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `BK-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const bookingData = {
      ...form,
      bookingId,
      planName: selectedPlan.name,
      planPriceUsd: selectedPlan.priceUsd,
      planPriceBdt: selectedPlan.priceBdt,
      estimatedFare: selectedPlan.priceBdt,
      paymentMethod: "sslcommerz",
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Failed to save booking.");
      }

      localStorage.setItem("airport_booking", JSON.stringify(data.booking));
      router.push("/booking/payment");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setSubmitError(message);
      setSubmitting(false);
    }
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
          {/* plan selection */}
          <div>
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Choose Your Plan</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Select a plan before continuing with the booking form.
                </p>
              </div>
              {selectedPlan ? (
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  Selected: {selectedPlan.name}
                </span>
              ) : null}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {PLANS.map((plan) => {
                const isSelected = plan.id === form.planId;
                return (
                  <label
                    key={plan.id}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-4 transition",
                      "bg-white shadow-sm dark:bg-gray-900",
                      isSelected
                        ? "border-blue-500 ring-2 ring-blue-500/30"
                        : "border-gray-200 hover:border-blue-300 dark:border-gray-800"
                    )}
                  >
                    <input
                      type="radio"
                      name="planId"
                      value={plan.id}
                      checked={isSelected}
                      onChange={handleChange}
                      required
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold uppercase tracking-wide">
                        {plan.name}
                      </p>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {plan.note}
                      </span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <p className="text-2xl font-extrabold">
                        ${plan.priceUsd}
                      </p>
                      <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                        / BDT {plan.priceBdt}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            {planError ? (
              <p className="mt-3 text-sm text-red-600 dark:text-red-400">
                {planError}
              </p>
            ) : null}
          </div>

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
              disabled={submitting}
              className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Saving..." : "Continue to Payment"}
            </button>
            {submitError ? (
              <p className="mt-3 text-sm text-red-600 dark:text-red-400">
                {submitError}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </main>
  );
}
