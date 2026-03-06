import React from "react";

export default function ServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-black text-white">
      {/* Common Header */}
      <div className="border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold">Our Services</h1>
          <p className="mt-2 text-white/70">
            Premium airport assistance tailored for you
          </p>
        </div>
      </div>

      {/* Page Content */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        {children}
      </div>

      {/* Common CTA */}
      <div className="border-t border-white/10 bg-black/50 py-10 text-center">
        <h3 className="text-xl font-semibold">Need Assistance?</h3>
        <a
          href="/booking"
          className="mt-4 inline-block rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white hover:bg-cyan-400 transition"
        >
          Book Now
        </a>
      </div>
    </section>
  );
}