import { ShieldCheck, Car, Clock, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      {/* Hero */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">
            About Our Airport Transfer Service
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-gray-600 dark:text-gray-400">
            We provide reliable, comfortable, and safe airport transportation
            services. Our goal is to make your travel experience smooth from
            pickup to destination.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 items-center">

          <Image
            src="/yearportservice.jpg"
            alt="Airport Transfer"
            className="rounded-2xl shadow-lg"
            width={600}
            height={400}
          />

          <div>
            <h2 className="text-3xl font-bold">
              Reliable Airport Transportation
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Our airport pickup and drop-off services are designed to give
              travelers a stress-free experience. Whether you're arriving or
              departing, our professional drivers ensure timely and comfortable
              rides.
            </p>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              With modern vehicles and experienced drivers, we guarantee
              safety, reliability, and convenience for every trip.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-6">

          <div className="text-center">
            <h2 className="text-3xl font-bold">
              Why Choose Our Service
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              We focus on providing the best airport transportation experience.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
              <Car className="mb-4 h-8 w-8 text-blue-500" />
              <h3 className="font-semibold">Comfortable Vehicles</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Travel in clean, modern, and comfortable vehicles.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
              <Clock className="mb-4 h-8 w-8 text-blue-500" />
              <h3 className="font-semibold">On-Time Pickup</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Our drivers always arrive on time to ensure smooth travel.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
              <ShieldCheck className="mb-4 h-8 w-8 text-blue-500" />
              <h3 className="font-semibold">Safe & Secure</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Your safety is our priority on every journey.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
              <Users className="mb-4 h-8 w-8 text-blue-500" />
              <h3 className="font-semibold">Professional Drivers</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Experienced and friendly drivers ready to help.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <h2 className="text-3xl font-bold">
            Ready to Book Your Airport Ride?
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Book your airport pickup or drop-off in just a few clicks.
          </p>

          <Link href="/#pricing" className="inline-block">          
          <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
            Book Now
          </button>
          </Link>

        </div>
      </section>
    </main>
  );
}