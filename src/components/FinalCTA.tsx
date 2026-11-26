"use client";

import { businessData } from "@/lib/businessData";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export default function FinalCTA({ onOpenBooking }: FinalCTAProps) {
  const primaryBranch = businessData.branches[0];

  return (
    <section className="py-24 lg:py-32 relative bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-3">
          Reservations
        </p>

        <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight mb-5">
          Appointments &amp; walk-ins.
        </h2>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed mb-10 font-normal">
          Book your preferred slot in advance or connect with our front desk directly via WhatsApp. 
          Walk-ins are welcomed daily across both our Tilakwadi and Nehru Nagar studios.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <button
            onClick={onOpenBooking}
            className="btn-terracotta cursor-pointer inline-flex items-center gap-2"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={`https://wa.me/${primaryBranch.whatsapp}?text=Hello%20Deepak's%20Spa%20Salon,%20I%20would%20like%20to%20reserve%20an%20appointment.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#059669]" />
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={`tel:${primaryBranch.phoneRaw}`}
            className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-2 px-3"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>Call {primaryBranch.phone}</span>
          </a>
        </div>

        <p className="text-xs text-[var(--text-muted)] tracking-wider uppercase font-medium">
          Tilakwadi Flagship &amp; Civil Hospital Road Studio · Open Daily 10:00 AM – 9:00 PM
        </p>
      </div>
    </section>
  );
}
