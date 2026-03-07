import { Suspense } from "react";
import BookingClient from "./BookingClient";

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
          <div className="mx-auto max-w-5xl px-4 py-12">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-sm shadow-sm dark:border-gray-800 dark:bg-gray-900">
              Loading booking form...
            </div>
          </div>
        </main>
      }
    >
      <BookingClient />
    </Suspense>
  );
}
