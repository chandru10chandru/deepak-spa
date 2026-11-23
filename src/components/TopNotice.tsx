"use client";

import { businessData } from "@/lib/businessData";
import { Phone, MapPin, Clock } from "lucide-react";

export default function TopNotice() {
  const primaryBranch = businessData.branches[0];

  return (
    <div className="w-full bg-[#F3ECE2] border-b border-[#E8DFD3] text-[11px] sm:text-xs text-[#5C554D] py-2 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1C19]">
            <Clock className="w-3 h-3 text-[#9E4D2B]" />
            <span>Open Daily · 10:00 AM – 9:00 PM</span>
          </span>
          <span className="hidden sm:inline text-[#D9CEBF]">/</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#8A8175]">
            <MapPin className="w-3 h-3 text-[#9E4D2B]" />
            <span>Tilakwadi (RPD Cross) &amp; Nehru Nagar, Belagavi</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${primaryBranch.phoneRaw}`}
            className="inline-flex items-center gap-1.5 text-[#1F1C19] hover:text-[#9E4D2B] transition-colors font-medium"
            aria-label={`Call ${primaryBranch.name}`}
          >
            <Phone className="w-3 h-3 text-[#9E4D2B]" />
            <span className="font-mono text-[11px] tracking-wide">{primaryBranch.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
