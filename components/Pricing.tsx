import Link from "next/link";

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

type Tier = {
  name: string;
  badge?: string;
  priceUsd: string;
  priceBdt: string;
  subtitle?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "SILVER",
    priceUsd: "$4.99",
    priceBdt: "৳500",
    subtitle:
      "From Departure Drop-off up to immigration OR After immigration up to arrival pickup point.",
    features: ["Per Passenger Charge", "Luggage Handling", "Warmly Receive Passenger"],
    ctaLabel: "Book Now",
    ctaHref: "/booking?plan=silver",
  },
  {
    name: "GOLD",
    badge: "MOST POPULAR",
    priceUsd: "$8.99",
    priceBdt: "৳1000",
    subtitle:
      "From Departure Drop-off up to Boarding Bridge OR From on arrival immigration up to arrival pickup point.",
    features: [
      "Warmly Receive Passenger",
      "Immigration assistance",
      "Luggage Handling",
      "Per Passenger Charge",
    ],
    ctaLabel: "Book Now",
    ctaHref: "/booking?plan=gold",
    highlighted: true,
  },
  {
    name: "PLATINUM",
    subtitle: "For FOREIGNER",
    priceUsd: "$12.99",
    priceBdt: "৳1500",
    features: [
      "On arrival visa assistance",
      "Domestics to international luggage assistance",
      "Luggage Handling",
      "Per Passenger Charge",
    ],
    ctaLabel: "Book Now",
    ctaHref: "/booking?plan=platinum",
  },
];

export default function Pricing({ id }: { id: string }) {
  return (
    <section id={id} className="border-t border-black/10 bg-gradient-to-b from-white to-slate-50 text-black dark:border-white/10 dark:from-slate-950 dark:to-black dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-cyan-700 dark:text-cyan-200/90">
            PRICING
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Choose your plan</h2>
          <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
            Simple per-passenger pricing with airport assistance and VIP-style support.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={cn(
                "relative overflow-hidden rounded-3xl border p-6 sm:p-7",
                "bg-white/75 border-black/10 shadow-xl shadow-black/5",
                "dark:bg-white/5 dark:border-white/10 dark:shadow-black/30",
                "transition hover:-translate-y-1.5 hover:shadow-2xl",
                t.highlighted && "ring-2 ring-cyan-500/40 dark:ring-cyan-300/40"
              )}
            >
              {/* Top glow for highlighted */}
              {t.highlighted && (
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cyan-500/15 to-transparent dark:from-cyan-300/15" />
              )}

              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold tracking-widest text-black/80 dark:text-white/80">
                    {t.name}
                  </p>
                  {t.subtitle && (
                    <p className="mt-1 text-xs font-semibold text-black/55 dark:text-white/55">
                      {t.subtitle}
                    </p>
                  )}
                </div>

                {t.badge && (
                  <span className="rounded-full bg-cyan-600/10 px-3 py-1 text-xs font-bold text-cyan-800 ring-1 ring-cyan-700/20 dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/30">
                    {t.badge}
                  </span>
                )}
              </div>

              <div className="mt-5">
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-extrabold">{t.priceUsd}</p>
                  <p className="text-sm font-semibold text-black/60 dark:text-white/60">
                    / {t.priceBdt}
                  </p>
                </div>
                <p className="mt-2 text-sm text-black/60 dark:text-white/60">
                  Per passenger
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-600/10 text-cyan-700 ring-1 ring-cyan-700/15 dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/25">
                      ✓
                    </span>
                    <span className="text-black/75 dark:text-white/80">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href={t.ctaHref}
                  className={cn(
                    "inline-flex w-full items-center justify-center rounded-2xl py-3 text-sm font-extrabold transition",
                    t.highlighted
                      ? "bg-cyan-600 text-white hover:bg-cyan-500"
                      : "bg-black/5 text-black hover:bg-black/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15",
                    t.highlighted
                      ? "shadow-lg shadow-cyan-600/20"
                      : "ring-1 ring-black/10 dark:ring-white/15"
                  )}
                >
                  {t.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate deal */}
        <div className="mt-10 rounded-3xl border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-extrabold">Corporate Deal</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
                If any company wants to use meet and greet services for themselves, they can
                sign a monthly or annual contract. Then the service charge will be reduced.
              </p>
            </div>

            <Link
              href="/booking"
              className="inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-extrabold transition
                         bg-cyan-600/10 text-cyan-800 ring-1 ring-cyan-700/20 hover:bg-cyan-600/15
                         dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/30 dark:hover:bg-cyan-400/20"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
