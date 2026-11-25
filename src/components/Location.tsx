"use client";

import { useState } from "react";
import Image from "next/image";
import { businessData, BranchInfo } from "@/lib/businessData";
import { Phone, Navigation, ExternalLink, Calendar } from "lucide-react";

interface LocationProps {
  onOpenBooking: (prefill?: { branch?: string }) => void;
}

export default function Location({ onOpenBooking }: LocationProps) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(businessData.branches[0].id);
  const [viewMode, setViewMode] = useState<"facade" | "map">("facade");

  const currentBranch: BranchInfo =
    businessData.branches.find((b) => b.id === selectedBranchId) ||
    businessData.branches[0];

  return (
    <section id="locations" className="py-24 lg:py-32 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-3">
              Locations &amp; Hours
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
              Two Belagavi studios.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-normal">
              Visit us in Tilakwadi on RPD Cross or near Kolhapur Circle in Nehru Nagar. 
              Both studios welcome appointments and walk-in guests daily from 10:00 AM to 9:00 PM.
            </p>
          </div>
        </div>

        {/* Minimal Branch Tabs */}
        <div className="flex items-center gap-8 overflow-x-auto pb-3 mb-10 no-scrollbar border-b border-[var(--border-subtle)]">
          {businessData.branches.map((branch, idx) => {
            const isSelected = branch.id === currentBranch.id;
            return (
              <button
                key={branch.id}
                onClick={() => setSelectedBranchId(branch.id)}
                className={`text-xs uppercase tracking-wider py-2 transition-colors cursor-pointer whitespace-nowrap relative ${
                  isSelected
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                <span>0{idx + 1} / {branch.name}</span>
                {isSelected && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Editorial Layout (Zero Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent-primary)] font-medium block mb-1.5">
                {currentBranch.tagline}
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[var(--text-primary)]">
                {currentBranch.name}
              </h3>
            </div>

            <div className="space-y-6 border-y border-[var(--border-subtle)] py-6 text-sm">
              {/* Address */}
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                  Address &amp; Landmark
                </span>
                <p className="text-[var(--text-primary)] leading-relaxed font-normal">
                  {currentBranch.address}, {currentBranch.area}, {currentBranch.city} — {currentBranch.pincode}
                </p>
                <p className="text-xs text-[var(--accent-primary)] mt-1 font-normal">
                  Landmark: {currentBranch.landmark}
                </p>
              </div>

              {/* Operating Hours */}
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                  Operating Hours
                </span>
                <p className="text-[var(--text-primary)] font-medium">
                  {currentBranch.hours}
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {currentBranch.openDays}
                </p>
              </div>

              {/* Direct Telephone */}
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                  Front Desk Telephone
                </span>
                <a
                  href={`tel:${currentBranch.phoneRaw}`}
                  className="font-mono text-base text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  {currentBranch.phone}
                </a>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={currentBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terracotta !py-2.5 !px-5 text-xs font-medium cursor-pointer inline-flex items-center gap-2"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${currentBranch.phoneRaw}`}
                className="btn-secondary !py-2.5 !px-5 text-xs font-medium cursor-pointer inline-flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>Call Studio</span>
              </a>

              <button
                onClick={() => onOpenBooking({ branch: currentBranch.name })}
                className="editorial-link cursor-pointer text-xs ml-auto"
              >
                <Calendar className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>Reserve here</span>
              </button>
            </div>
          </div>

          {/* Right Visual / Map Switcher */}
          <div className="lg:col-span-7 flex flex-col">
            {/* View Mode Switcher */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)] text-xs">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setViewMode("facade")}
                  className={`text-xs uppercase tracking-wider py-1 transition-colors cursor-pointer ${
                    viewMode === "facade"
                      ? "text-[var(--text-primary)] font-semibold underline underline-offset-4 decoration-[var(--accent-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  Storefront Photo
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("map")}
                  className={`text-xs uppercase tracking-wider py-1 transition-colors cursor-pointer ${
                    viewMode === "map"
                      ? "text-[var(--text-primary)] font-semibold underline underline-offset-4 decoration-[var(--accent-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  Interactive Map
                </button>
              </div>

              <a
                href={currentBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[11px]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Display Area */}
            {viewMode === "facade" ? (
              <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <Image
                  src="/images/exterior.jpg"
                  alt="Deepak's Spa Salon Storefront Entrance, RPD Cross Belagavi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-xs text-white/95">
                  <span className="font-serif-luxury text-sm block">
                    Official Storefront Facade
                  </span>
                  <span className="text-[11px] text-white/80 block mt-0.5">
                    Look for the glowing cursive neon signage on RPD Cross, Tilakwadi
                  </span>
                </div>
              </div>
            ) : (
              <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <iframe
                  title={`Map of ${currentBranch.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${currentBranch.coordinates.lat},${currentBranch.coordinates.lng}&hl=en&z=16&output=embed`}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
