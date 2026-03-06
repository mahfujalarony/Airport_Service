"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Pricing from "@/components/Pricing";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AssistanceServicesSection from "@/components/AssistanceServicesSection";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

export default function HomePage() {
  const Youtube_video_url = "https://youtu.be/qxnBcZ0CETg?si=njovtYLxVykIpvd5";
  const youtube_video_id = Youtube_video_url.split("/")[3].split("?")[0];


  const heroImages = useMemo(
    () => ["/plain.jpg", "/plain2.jpg", "/plain3.jpg", "/plain4.jpg"], // <-- আপনার ছবিগুলো দিন
    []
  );

  const [bgIndex, setBgIndex] = useState(0);

  // slideshow
  useEffect(() => {
    if (heroImages.length <= 1) return;
    const t = setInterval(() => {
      setBgIndex((i) => (i + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(t);
  }, [heroImages.length]);

  const serviceContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };

  const serviceItem: Variants = {
    hidden: { opacity: 0, y: 26, x: -8, rotate: -1.5, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 16 },
    },
  };

  return (
    <main className="min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        {/* multi background */}
        <div className="absolute inset-0 -z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={bgIndex}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={heroImages[bgIndex]}
                alt="Airport airplane background"
                fill
                priority
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* overlay for both themes */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-800/90 via-sky-500/45 to-black/45 dark:from-black/80 dark:via-cyan-900/35 dark:to-black/90" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-sm font-semibold tracking-widest text-cyan-100/95"
          >
            Our Services
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl"
          >
            Dhaka Airport Services{" "}
            <span className="text-white/90">
              Meet &amp; Greet, Fast Track &amp; Car Service
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            Premium airport assistance for arrivals, departures, and transfers— smooth,
            fast, and stress-free.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/booking"
                className="rounded-xl bg-cyan-400/25 px-5 py-3 text-sm font-bold text-white
                           ring-1 ring-cyan-300/35 hover:bg-cyan-400/30 hover:ring-cyan-300/55 transition"
              >
                Book Now
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/service"
                className="rounded-xl bg-white/15 px-5 py-3 text-sm font-bold text-white
                           ring-1 ring-white/20 hover:bg-white/20 hover:ring-white/35 transition"
              >
                View Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="relative border-t border-black/10 dark:border-white/10 bg-gradient-to-b from-white to-slate-50 dark:from-black dark:to-slate-950 transition-colors overflow-hidden">
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="pointer-events-none absolute -top-16 right-[-10%] h-64 w-64 rounded-full bg-gradient-to-br from-cyan-300/20 via-sky-300/10 to-transparent blur-3xl"
        />

        <motion.div
          variants={serviceContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[360px_1fr] md:items-start"
        >
          {/* Small image card */}
          <motion.div
            variants={serviceItem}
            whileHover={{ y: -6 }}
            className="overflow-hidden rounded-3xl border border-black/10 dark:border-white/10
                       bg-white/70 dark:bg-white/5 shadow-2xl shadow-black/10 dark:shadow-black/30"
          >
            <div className="relative aspect-[4/3]">
              <Image src="/services.jpg" alt="Service thumbnail" fill className="object-cover" />
              <motion.div
                initial={{ opacity: 0.3 }}
                whileHover={{ opacity: 0.45 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
              />
            </div>

            <div className="p-5">
              <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-200/90">
                Assistance & Transfers
              </p>
              <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
                Dedicated staff, fast processing, and comfortable vehicles for safe journeys.
              </p>
            </div>
          </motion.div>

          {/* Text content */}
          <div className="space-y-8">
            <motion.div
              variants={serviceItem}
              className="rounded-3xl border border-black/10 dark:border-white/10
                         bg-white/70 dark:bg-white/5 p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/25"
            >
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Departure Assistant Service:
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-black/75 dark:text-white/80 sm:text-base">
                We greet and assist departing passengers at the terminal gate.
                Our staff help with luggage, complete security scanning, guide passengers to their airline’s check-in counter, assist with baggage drop, fill out the departure card, and escort them to the immigration gate.{"\n"}
                (For VIPs, we provide additional immigration assistance.)
              </p>
            </motion.div>

            <motion.div
              variants={serviceItem}
              className="rounded-3xl border border-black/10 dark:border-white/10
                         bg-white/70 dark:bg-white/5 p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/25"
            >
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Arrival Assistant Service:
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-black/75 dark:text-white/80 sm:text-base">
                We provide International-to-Domestic or Domestic-to-International transfer support.{"\n"}
                A wide range of vehicles is available to safely transfer passengers from the airport to their hotel/home or bring them back to the airport on time.
              </p>
            </motion.div>

            <motion.div variants={serviceItem} className="flex flex-wrap gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="rounded-xl bg-black/5 dark:bg-white/10 px-5 py-3 text-sm font-bold
                             text-black dark:text-white ring-1 ring-black/10 dark:ring-white/15
                             hover:bg-black/10 dark:hover:bg-white/15 transition"
                >
                  Contact Us
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/booking"
                  className="rounded-xl bg-cyan-500/15 dark:bg-cyan-400/20 px-5 py-3 text-sm font-bold
                             text-cyan-900 dark:text-cyan-100 ring-1 ring-cyan-600/25 dark:ring-cyan-300/30
                             hover:bg-cyan-500/20 dark:hover:bg-cyan-400/25 transition"
                >
                  Book Now
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ABOUT + VIDEO */}
      <section className="border-t border-black/10 dark:border-white/10 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-black transition-colors">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-2 lg:items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-sm font-semibold tracking-widest text-cyan-700 dark:text-cyan-200/90">
              Know Meet And Greet...
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              About our company
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-black/70 dark:text-white/80 sm:text-base">
              <p>
                Airport Help Service BD provides reliable Meet &amp; Greet Service and Airport Assistance at Hazrat Shahjalal International Airport, Dhaka. We believe every journey should be stress-free, comfortable, and secure.
              </p>

              <p>
                Our vision is to be the most trusted Dhaka Airport Meet &amp; Greet Service Provider in Bangladesh, Always standing by passengers with professional assistance.
              </p>

              <p>
                Airport Help Service BD offers passengers fast-track movement and VIP-style facilities at Hazrat Shahjalal International Airport. We are available 24/7, 365 days a year.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/service"
                  className="rounded-xl bg-black/5 dark:bg-white/10 px-5 py-3 text-sm font-bold
                             text-black dark:text-white ring-1 ring-black/10 dark:ring-white/15
                             hover:bg-black/10 dark:hover:bg-white/15 transition"
                >
                  View Services
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/booking"
                  className="rounded-xl bg-cyan-500/15 dark:bg-cyan-400/20 px-5 py-3 text-sm font-bold
                             text-cyan-900 dark:text-cyan-100 ring-1 ring-cyan-600/25 dark:ring-cyan-300/30
                             hover:bg-cyan-500/20 dark:hover:bg-cyan-400/25 transition"
                >
                  Book Now
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Video */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-black/10 dark:border-white/10
                       bg-white/70 dark:bg-white/5 p-2 shadow-2xl shadow-black/10 dark:shadow-black/30"
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${youtube_video_id}?autoplay=0&modestbranding=1&rel=0`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-black/10 dark:ring-white/10" />
            </div>

            <div className="px-3 pb-3 pt-4">
              <p className="text-xs font-semibold text-black/60 dark:text-white/60">
                Watch: Meet &amp; Greet walkthrough
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRICING */}
      <Pricing id="pricing" />
      <StatsSection />
      <TestimonialsSection />
      <AssistanceServicesSection />
      <FAQSection id="faq" />
      <Footer id="contact" />
    </main>
  );
}
