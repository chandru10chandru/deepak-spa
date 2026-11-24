"use client";

import { useState } from "react";
import Image from "next/image";
import { businessData } from "@/lib/businessData";
import { ArrowUpRight } from "lucide-react";

interface ServicesProps {
  onOpenBooking: (prefill?: { service?: string; branch?: string }) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<string>(businessData.services[0].id);

  const currentCategory =
    businessData.services.find((cat) => cat.id === activeCategory) ||
    businessData.services[0];

  return (
    <section id="services" className="py-20 lg:py-28 relative bg-[#FAF7F2] border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-3">
              Services &amp; Pricing Consultation
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-normal text-[var(--text-primary)] tracking-tight">
              The Salon Menu.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-normal">
              Every service begins with a personal consultation to understand your hair or skin type. 
              Unisex treatments across both Belagavi studios.
            </p>
          </div>
        </div>

        {/* Minimal Category Tabs */}
        <div className="flex items-center gap-8 overflow-x-auto pb-4 mb-12 no-scrollbar border-b border-[var(--border-subtle)]">
          {businessData.services.map((category, idx) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`text-xs uppercase tracking-wider py-2 transition-colors cursor-pointer whitespace-nowrap relative ${
                  isActive
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                <span>0{idx + 1} / {category.name}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Editorial Layout (Zero SaaS Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Category Photo & Overview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-[#F3ECE2] border border-[var(--border-subtle)] shadow-sm">
              <Image
                src={currentCategory.image}
                alt={currentCategory.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center filter brightness-[0.96]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#EBE3D7] font-medium block mb-1">
                  Treatment Category
                </span>
                <h3 className="font-serif-luxury text-xl sm:text-2xl mb-2">
                  {currentCategory.name}
                </h3>
                <p className="text-xs text-white/80 leading-relaxed font-normal">
                  {currentCategory.shortDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clean Editorial Service Rows (Pure Hairline Rules) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {currentCategory.items.map((item) => (
                <div
                  key={item.id}
                  className="py-6 sm:py-8 flex flex-col justify-between group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                    <h4 className="font-serif-luxury text-lg sm:text-xl text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <span className="text-[11px] text-[var(--text-muted)] font-mono">
                      Consultation Included
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl font-normal mb-4">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {item.idealFor ? `Ideal for: ${item.idealFor}` : "Suitable for all clients"}
                    </span>

                    <button
                      onClick={() => onOpenBooking({ service: item.title })}
                      className="editorial-link cursor-pointer text-xs"
                    >
                      <span>Reserve appointment</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Honest Consultation Policy Statement */}
            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex items-start gap-4 text-xs text-[var(--text-muted)]">
              <span className="font-serif-luxury text-sm text-[var(--accent-primary)] italic font-medium">
                Note on rates:
              </span>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                Because every client has different hair length, density, and treatment history, exact rates are agreed upon transparently during your initial consultation before starting any service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
