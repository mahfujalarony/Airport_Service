"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

type Service = {
  title: string;
  subtitle?: string;
  features: string[];
};

const services: Service[] = [
  {
    title: "Departure Assistance Service",
    features: [
      "Personalized Meet and Greet: Dhaka Airport assistance hostess will warmly welcome you at Hazrat Shahjalal International Airport.",
      "Departure Formalities Assistance: Receive comprehensive assistance with all departure procedures processing to ensure a smooth transition.",
      "Porter Service: Our team will assist with the retrieval and handling of baggage, making your departure experience hassle-free.",
      "Our Assistant Will Receive You From Your Vehicle: We'll ensure you are smoothly escorted to your Immigration or Boarding Gate.",
    ],
  },
  {
    title: "Arrival Assistance Service",
    features: [
      "Personalized Meet and Greet: Dhaka Airport assistance hostess will warmly welcome you at the end of the aerobridge or at the arrival gate.",
      "Arrival Formalities Assistance: Receive comprehensive assistance with all arrival procedures processing to ensure a smooth transition.",
      "Porter Service: Our team will assist with the retrieval and handling of baggage, making your arrival experience hassle-free.",
      "Escort to Your Vehicle or Receiving Party: We'll ensure you are smoothly escorted to your vehicle or the person meeting you.",
    ],
  },
  {
    title: "Visa On Arrival Service (VOA)",
    features: [
      "Visa Support: Our Assistant will help you getting fast visa processing.",
      "Personalized Meet and Greet: Dhaka Airport assistance hostess will warmly welcome you at the end of the aerobridge or at the arrival gate.",
      "Arrival Formalities Assistance: Receive comprehensive assistance with all arrival procedures processing to ensure a smooth transition.",
      "Porter Service: Our team will assist with the retrieval and handling of baggage, making your arrival experience hassle-free.",
      "Escort to Your Vehicle or Receiving Party: We'll ensure you are smoothly escorted to your vehicle or the person meeting you.",
    ],
  },
];

export default function AssistanceServicesSection() {
  return (
    <section className="border-t border-black/10 bg-gradient-to-b from-white to-slate-50 text-black dark:border-white/10 dark:from-slate-950 dark:to-black dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-widest text-cyan-700 dark:text-cyan-200/90">
            AIRPORT SERVICES
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Premium Assistance Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
            Smooth, secure and stress-free airport experiences tailored to your needs.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-black/10 bg-white/80 p-7 shadow-xl shadow-black/5 transition
                         dark:border-white/10 dark:bg-white/5 dark:shadow-black/30"
            >
              <h3 className="text-xl font-extrabold">{service.title}</h3>

              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-black/75 dark:text-white/80">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-600/10 text-cyan-700 ring-1 ring-cyan-700/20 dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/30">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/#pricing"
                className="mt-8 inline-flex w-full items-center justify-center rounded-2xl py-3 text-sm font-extrabold transition
                           bg-cyan-600 text-white hover:bg-cyan-500 shadow-lg shadow-cyan-600/20"
              >
                View Plans
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
