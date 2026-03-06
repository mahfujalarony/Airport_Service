"use client";

import React, { useMemo } from "react";
import { motion, type Variants } from "framer-motion";

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

type Testimonial = {
  quote: string;
  name: string;
  location: string;
};

export default function TestimonialsSection() {
  const testimonials = useMemo<Testimonial[]>(
    () => [
      {
        quote:
          "After my flight landed, I booked Airport Help Service BD’s airport transfer and car service in Dhaka. They picked me up directly from the terminal gate and ensured a safe and comfortable ride. The driver was punctual, polite, and the vehicle was in excellent condition. I can confidently say that if you need airport car hire and transfer service in Dhaka, Airport Help Service BD is the best choice.",
        name: "Ruhan Hasnain",
        location: "Gazipur, Dhaka",
      },
      {
        quote:
          "I engaged their service based on my cousin's prior positive experience and wholehearted recommendation. I am thoroughly satisfied with the airport help service they provided and will undoubtedly use their service again.",
        name: "Shanta Das",
        location: "London, United Kingdom",
      },
      {
        quote:
          "I travel through Hazrat Shahjalal International Airport almost every month, and Airport Help Service BD has become my go-to choice. Their Meet & Greet Service in Dhaka Airport saves me from long queues, while the VIP fast track immigration service ensures I never miss a flight. On my last trip, I also booked their airport transfer in Dhaka, and the experience was seamless from start to finish. For frequent flyers like me, this is the most reliable airport assistance service in Bangladesh.",
        name: "Eva Rohoman",
        location: "U.S.A",
      },
      {
        quote:
          "As a frequent international traveler, saving time is very important to me. Using Airport Help Service BD’s Departure Assistance in Dhaka Airport was one of the best decisions for my business trip. Their staff guided me through check-in, security scanning, and immigration quickly and efficiently. This VIP Airport Service in Bangladesh is absolutely professional and reliable.",
        name: "Mahmodul Hasan",
        location: "Dhaka, Bangladesh",
      },
      {
        quote:
          "When I arrived at Dhaka Hazrat Shahjalal International Airport, the Airport Help Service BD team welcomed me right away. From collecting baggage to completing immigration, everything was smooth and hassle-free. Their Meet & Greet Service in Dhaka Airport made my family’s journey comfortable and safe. For anyone traveling with children or elderly members, this fast track immigration service is truly outstanding.",
        name: "Bayazid Ahammed",
        location: "Narsingdi",
      },
      {
        quote:
          "For our corporate guests, we regularly use Airport Help Service BD’s VIP Meet & Greet Service in Dhaka Airport. Our guests always mention how comfortable and stress-free their experience is with full support from gate to gate. From luggage handling to document checking and fast-track immigration, everything is managed so professionally that it also enhances our company’s brand image. Anyone looking for corporate airport assistance in Bangladesh should highly consider them.",
        name: "Shawon Kaiyum",
        location: "Dhaka, Bangladesh",
      },
    ],
    []
  );

  const container: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.08,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="border-t border-black/10 bg-gradient-to-b from-white to-slate-50 text-black dark:border-white/10 dark:from-slate-950 dark:to-black dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-widest text-cyan-700 dark:text-cyan-200/90">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            What our happy travelers say about us.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
            Real experiences, real satisfaction.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t, idx) => (
            <motion.article
              key={`${t.name}-${idx}`}
              variants={item}
              whileHover={{ y: -6 }}
              className={cn(
                "relative overflow-hidden rounded-3xl border p-6",
                "border-black/10 bg-white/75 shadow-xl shadow-black/5",
                "dark:border-white/10 dark:bg-white/5 dark:shadow-black/30",
                "transition"
              )}
            >
              {/* subtle top glow */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cyan-500/10 to-transparent dark:from-cyan-300/10" />

              <div className="flex items-start gap-3">
                <span className="select-none text-3xl font-extrabold text-cyan-700/60 dark:text-cyan-200/60">
                  “
                </span>
                <p className="text-sm leading-relaxed text-black/75 dark:text-white/80">
                  {t.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold">{t.name}</p>
                  <p className="mt-1 text-xs font-semibold text-black/55 dark:text-white/55">
                    {t.location}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 rounded-full bg-cyan-600/10 px-3 py-1 text-xs font-bold text-cyan-800 ring-1 ring-cyan-700/20 dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/30">
                  ★★★★★
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
