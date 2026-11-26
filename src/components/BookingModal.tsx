"use client";

import { useState, useEffect } from "react";
import { businessData } from "@/lib/businessData";
import { buildWhatsAppUrl } from "@/lib/utils";
import { X, MessageCircle, Phone, Calendar, Clock, User, CheckCircle2 } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: {
    service?: string;
    branch?: string;
  };
}

export default function BookingModal({ isOpen, onClose, prefill }: BookingModalProps) {
  const [selectedBranch, setSelectedBranch] = useState<string>(
    prefill?.branch || businessData.branches[0].name
  );
  const [selectedService, setSelectedService] = useState<string>(
    prefill?.service || "Haircut & Finish"
  );
  const [dateType, setDateType] = useState<"Today" | "Tomorrow" | "Custom">("Today");
  const [customDate, setCustomDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("Afternoon (1 PM - 5 PM)");
  const [preferredStylist, setPreferredStylist] = useState<string>("First Available Specialist");
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");

  useEffect(() => {
    if (prefill?.branch) setSelectedBranch(prefill.branch);
    if (prefill?.service) setSelectedService(prefill.service);
  }, [prefill]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentBranchObj =
    businessData.branches.find((b) => b.name === selectedBranch) ||
    businessData.branches[0];

  const effectiveDate = dateType === "Custom" && customDate ? customDate : dateType;

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const waUrl = buildWhatsAppUrl(currentBranchObj.whatsapp, {
      branch: selectedBranch,
      service: selectedService,
      stylist: preferredStylist,
      date: effectiveDate,
      time: selectedTimeSlot,
      customNote: guestName
        ? `Guest Name: ${guestName}${guestPhone ? ` (Contact: ${guestPhone})` : ""}`
        : undefined,
    });
    window.open(waUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-lg rounded-sm bg-[#FAF7F2] border border-[var(--border-medium)] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-[var(--text-primary)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        {/* Sticky Header */}
        <div className="p-5 sm:p-7 border-b border-[var(--border-subtle)] bg-[#FAF7F2] relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>

          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-1">
            Reservations &amp; Enquiries
          </p>
          <h3 id="booking-modal-title" className="font-serif-luxury text-2xl sm:text-3xl text-[var(--text-primary)]">
            Reserve an Appointment
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 font-normal max-w-sm">
            Select your preferred studio, treatment, and slot. We confirm availability immediately via WhatsApp.
          </p>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleWhatsAppBooking} className="p-5 sm:p-7 space-y-5 overflow-y-auto flex-1">
          {/* 1. Branch Selector */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-medium">
              1. Select Belagavi Studio
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {businessData.branches.map((b) => {
                const isSelected = selectedBranch === b.name;
                return (
                  <button
                    type="button"
                    key={b.id}
                    onClick={() => setSelectedBranch(b.name)}
                    className={`p-3 rounded-sm border text-left transition-all cursor-pointer relative flex flex-col justify-between ${
                      isSelected
                        ? "border-[var(--accent-primary)] bg-[var(--accent-subtle)]/60 shadow-xs ring-1 ring-[var(--accent-primary)]/30"
                        : "border-[var(--border-subtle)] bg-white hover:border-[var(--border-medium)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text-primary)] block">
                        {b.shortName || b.name}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      )}
                    </div>
                    <span className="text-[11px] text-[var(--text-muted)] block mt-1">
                      {b.landmark}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Service Selection */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-medium">
              2. Treatment or Service
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-white text-[var(--text-primary)] text-sm sm:text-xs rounded-sm px-3.5 py-3 border border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] focus:outline-none"
            >
              <option value="Complimentary Consultation First">
                Consultation First (I will decide service at salon)
              </option>
              {businessData.services.flatMap((cat) =>
                cat.items.map((item) => (
                  <option key={item.id} value={item.title}>
                    {cat.name}: {item.title}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* 3. Date & Time Window */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-medium">
                3. Preferred Date
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["Today", "Tomorrow", "Custom"] as const).map((d) => (
                  <button
                    type="button"
                    key={d}
                    onClick={() => setDateType(d)}
                    className={`py-2 px-2 text-xs rounded-sm border transition-colors cursor-pointer text-center font-medium ${
                      dateType === d
                        ? "border-[var(--accent-primary)] bg-[var(--accent-subtle)]/70 text-[var(--accent-primary)]"
                        : "border-[var(--border-subtle)] bg-white text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {d === "Custom" ? "Pick Date" : d}
                  </button>
                ))}
              </div>

              {dateType === "Custom" && (
                <div className="mt-2">
                  <input
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-white text-[var(--text-primary)] text-sm sm:text-xs rounded-sm px-3.5 py-2.5 border border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-medium">
                Preferred Time Slot
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Morning", sub: "10 AM - 1 PM" },
                  { label: "Afternoon", sub: "1 PM - 5 PM" },
                  { label: "Evening", sub: "5 PM - 9 PM" },
                ].map((slot) => {
                  const val = `${slot.label} (${slot.sub})`;
                  const isSelected = selectedTimeSlot === val;
                  return (
                    <button
                      type="button"
                      key={slot.label}
                      onClick={() => setSelectedTimeSlot(val)}
                      className={`p-2 text-center rounded-sm border transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[var(--accent-primary)] bg-[var(--accent-subtle)]/70 text-[var(--accent-primary)] font-medium"
                          : "border-[var(--border-subtle)] bg-white text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="block text-xs font-medium">{slot.label}</span>
                      <span className="block text-[10px] text-[var(--text-muted)] mt-0.5">{slot.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. Specialist Preference (Optional) */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-medium">
              4. Stylist Preference (Optional)
            </label>
            <select
              value={preferredStylist}
              onChange={(e) => setPreferredStylist(e.target.value)}
              className="w-full bg-white text-[var(--text-primary)] text-sm sm:text-xs rounded-sm px-3.5 py-2.5 border border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              <option value="First Available Specialist">First Available Specialist</option>
              {businessData.verifiedStylists.map((st) => (
                <option key={st.name} value={`${st.name} (${st.role})`}>
                  {st.name} — {st.role}
                </option>
              ))}
            </select>
          </div>

          {/* 5. Contact Details */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-medium">
              5. Your Details (Optional)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="Your Name (e.g. Rahul)"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full bg-white text-[var(--text-primary)] text-sm sm:text-xs rounded-sm px-3.5 py-2.5 border border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:outline-none placeholder-[var(--text-muted)]"
              />
              <input
                type="tel"
                placeholder="Phone (e.g. 98765 43210)"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className="w-full bg-white text-[var(--text-primary)] text-sm sm:text-xs rounded-sm px-3.5 py-2.5 border border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:outline-none placeholder-[var(--text-muted)]"
              />
            </div>
          </div>

          {/* WhatsApp Direct Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="btn-terracotta w-full py-3.5 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2.5 cursor-pointer shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Confirm on WhatsApp</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-[var(--text-muted)] mt-3">
              <span>Or speak to front desk:</span>
              <a
                href={`tel:${currentBranchObj.phoneRaw}`}
                className="inline-flex items-center gap-1 text-[var(--accent-primary)] font-mono font-medium hover:underline"
              >
                <Phone className="w-3 h-3" />
                <span>{currentBranchObj.phone}</span>
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
