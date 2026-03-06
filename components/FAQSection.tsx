"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQItem = {
  id: number;
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "How do I book an airport pickup service?",
    answer:
      "You can book our airport pickup service by selecting your location, pickup date, time, and confirming your booking through our website.",
  },
  {
    id: 2,
    question: "Can I schedule a ride in advance?",
    answer:
      "Yes, you can easily schedule your airport ride in advance to ensure timely pickup and a smooth travel experience.",
  },
  {
    id: 3,
    question: "Do you provide service at night?",
    answer:
      "Yes, our airport pickup and drop-off service is available 24/7, including late-night and early-morning hours.",
  },
  {
    id: 4,
    question: "What if my flight is delayed?",
    answer:
      "No worries. We track flight timing when possible and try to adjust pickup schedules accordingly for delayed arrivals.",
  },
  {
    id: 5,
    question: "How can I contact the driver?",
    answer:
      "Once your booking is confirmed, you will receive the driver's contact details before pickup time.",
  },
];

export default function FAQSection({ id }: { id: string }) {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id={id} className="w-full bg-white py-16 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-3 inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-600 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-400">
            FAQ
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 dark:text-gray-400 sm:text-base">
            Find answers to common questions about our airport pickup and travel
            services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm transition-all duration-300 dark:border-gray-800 dark:bg-gray-900"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-base font-semibold sm:text-lg">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-gray-200 px-5 py-4 text-sm leading-7 text-gray-600 dark:border-gray-800 dark:text-gray-400 sm:text-base">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}