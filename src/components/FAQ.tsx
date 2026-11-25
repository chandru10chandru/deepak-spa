"use client";

import { useState } from "react";
import { businessData } from "@/lib/businessData";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-3">
            Questions &amp; Answers
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
            Frequently asked questions.
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-3 font-normal max-w-xl">
            Practical details regarding appointments, consultations, walk-in availability, and hygiene standards.
          </p>
        </div>

        {/* Clean Editorial Accordion with Hairline Rules */}
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {businessData.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-2 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                >
                  <span className="font-serif-luxury text-lg sm:text-xl text-[var(--text-primary)] pr-4 font-normal group-hover:text-[var(--accent-primary)] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--accent-primary)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pt-2 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed font-normal max-w-3xl">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
