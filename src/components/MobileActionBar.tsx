"use client";

import { businessData } from "@/lib/businessData";
import { MessageCircle, Phone, Calendar } from "lucide-react";

interface MobileActionBarProps {
  onOpenBooking: () => void;
}

export default function MobileActionBar({ onOpenBooking }: MobileActionBarProps) {
  const primaryBranch = businessData.branches[0];

  return (
    <aside
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[var(--border-subtle)] px-4 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-2px_10px_rgba(0,0,0,0.05)]"
    >
      <div className="grid grid-cols-3 gap-2.5 max-w-sm mx-auto">
        {/* WhatsApp */}
        <a
          href={`https://wa.me/${primaryBranch.whatsapp}?text=Hello%20Deepak's%20Spa%20Salon,%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-4 h-4 mb-0.5 text-[#059669]" />
          <span className="text-[10px] font-medium tracking-wide">
            WhatsApp
          </span>
        </a>

        {/* Call */}
        <a
          href={`tel:${primaryBranch.phoneRaw}`}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          aria-label="Call salon"
        >
          <Phone className="w-4 h-4 text-[var(--accent-primary)] mb-0.5" />
          <span className="text-[10px] font-medium tracking-wide">
            Call
          </span>
        </a>

        {/* Book */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded bg-[var(--accent-primary)] text-white font-medium transition-transform active:scale-95 cursor-pointer shadow-xs"
          aria-label="Book appointment"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] tracking-wider uppercase font-semibold">
            Book
          </span>
        </button>
      </div>
    </aside>
  );
}
