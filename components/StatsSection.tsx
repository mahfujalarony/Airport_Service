"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import React, { useEffect, useMemo, useRef, useState } from "react";

type Stat = {
  labelTop?: string; // optional (e.g., "24 Hours")
  labelBottom: string; // e.g., "Available"
  value: number;
  suffix?: string; // e.g., "+", ""
};

function formatNumber(n: number) {
  return n.toLocaleString("en-US");
}

function useCountUp(target: number, startWhen: boolean, durationMs = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!startWhen) return;

    let raf = 0;
    const start = performance.now();
    const from = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(from + (target - from) * eased);
      setValue(current);

      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, startWhen, durationMs]);

  return value;
}

function StatCard({ stat, start }: { stat: Stat; start: boolean }) {
  const val = useCountUp(stat.value, start, 1300);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 backdrop-blur-xl
                 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30"
    >
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-extrabold tracking-tight text-black dark:text-white sm:text-4xl">
          {formatNumber(val)}
        </span>
        {stat.suffix && (
          <span className="text-xl font-extrabold text-cyan-700 dark:text-cyan-300">
            {stat.suffix}
          </span>
        )}
      </div>

      <div className="mt-2 text-sm font-semibold text-black/65 dark:text-white/65">
        {stat.labelTop ? (
          <>
            <span className="block">{stat.labelTop}</span>
            <span className="block">{stat.labelBottom}</span>
          </>
        ) : (
          <span className="block">{stat.labelBottom}</span>
        )}
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  const stats: Stat[] = useMemo(
    () => [
      { labelTop: "24 Hours", labelBottom: "Available", value: 24 },
      { labelBottom: "Clients Rating", value: 254, suffix: "+" },
      { labelBottom: "Happy Customers", value: 3000, suffix: "+" },
      { labelBottom: "Awards won", value: 27 },
    ],
    []
  );

  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

  return (
    <section className="relative  overflow-hidden border-t border-black/10 bg-white text-black dark:border-white/10 dark:bg-black dark:text-white">
      {/* Background plane image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/plain.jpg"
          alt="Plane background"
          fill
          className="object-cover"
          priority={false}
        />
        {/* overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/90 dark:from-black/70 dark:via-black/55 dark:to-black/80" />
      </div>

      <div ref={ref} className="mx-auto max-w-6xl px-4 py-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-widest text-cyan-700 dark:text-cyan-200/90">
            TRUSTED STATS
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Numbers that speak for us
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
            Fast, friendly, and reliable assistance—around the clock.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.labelBottom} stat={s} start={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}