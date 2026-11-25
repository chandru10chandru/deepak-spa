"use client";

import { useState } from "react";
import Image from "next/image";
import { businessData, GalleryItem } from "@/lib/businessData";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filterOptions = [
    { label: "All Spaces", value: "all" },
    { label: "Styling Floor", value: "interior" },
    { label: "Private Spa Suites", value: "spa" },
    { label: "Hair Craft", value: "hair" },
    { label: "Skincare", value: "skincare" },
    { label: "Grooming", value: "grooming" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? businessData.gallery
      : businessData.gallery.filter((item) => item.category === activeFilter);

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = businessData.gallery.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % businessData.gallery.length;
    setSelectedItem(businessData.gallery[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = businessData.gallery.findIndex((i) => i.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + businessData.gallery.length) % businessData.gallery.length;
    setSelectedItem(businessData.gallery[prevIndex]);
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-3">
              Visual Atmosphere
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
              Inside the studios.
            </h2>
          </div>

          {/* Minimal Text Filter Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto pb-2 no-scrollbar border-b border-[var(--border-subtle)]">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setActiveFilter(opt.value)}
                className={`text-xs uppercase tracking-wider py-1.5 transition-colors cursor-pointer whitespace-nowrap relative ${
                  activeFilter === opt.value
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {opt.label}
                {activeFilter === opt.value && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Lookbook Layout (Zero Generic Card Grids) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredItems.map((item, idx) => {
            const colSpan =
              activeFilter === "all"
                ? idx === 0
                  ? "md:col-span-12 h-[380px] sm:h-[480px] lg:h-[540px]"
                  : idx === 1 || idx === 2
                  ? "md:col-span-6 h-[340px] sm:h-[420px]"
                  : "md:col-span-4 h-[300px] sm:h-[380px]"
                : "md:col-span-6 h-[340px] sm:h-[420px]";

            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`group relative rounded-sm overflow-hidden border border-[var(--border-subtle)] bg-[#F3ECE2] cursor-pointer shadow-sm ${colSpan}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-[1.015] transition-transform duration-700 filter brightness-[0.94] group-hover:brightness-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                {/* Subtle Image Info */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-serif-luxury text-base sm:text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-1 max-w-lg font-normal">
                      {item.caption}
                    </p>
                  </div>

                  <div className="text-white/70 group-hover:text-white transition-colors shrink-0 ml-4">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1B18]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-5 right-5 p-2 rounded-full text-white/60 hover:text-white bg-white/10 hover:bg-white/20 transition-colors z-10 cursor-pointer"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full text-white/70 hover:text-white bg-black/60 border border-white/10 transition-colors z-10 cursor-pointer"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full text-white/70 hover:text-white bg-black/60 border border-white/10 transition-colors z-10 cursor-pointer"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full h-[70vh] sm:h-[82vh] rounded-sm overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedItem.image}
              alt={selectedItem.title}
              fill
              sizes="90vw"
              className="object-contain bg-[#171412]"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-black/85 border-t border-white/10 text-center text-white">
              <h4 className="font-serif-luxury text-base sm:text-lg">{selectedItem.title}</h4>
              <p className="text-xs text-white/80 mt-1">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
