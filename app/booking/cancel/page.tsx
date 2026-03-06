import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="w-full max-w-2xl rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-yellow-100 text-3xl dark:bg-yellow-950/40">
          !
        </div>

        <h1 className="mt-6 text-3xl font-bold">Payment Cancelled</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">
          Your booking is still saved, but payment was not completed.
        </p>

        <div className="mt-8 rounded-2xl border border-gray-200 p-5 text-left dark:border-gray-800">
          <h2 className="text-lg font-semibold">You can now</h2>
          <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>• Resume payment from the payment page</p>
            <p>• Edit your booking details</p>
            <p>• Contact support if you need help</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/booking/payment"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Resume Payment
          </Link>

          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            Edit Booking
          </Link>
        </div>
      </div>
    </main>
  );
}