"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { businessData } from "@/lib/businessData";
import { Menu, X, Phone, MessageCircle, Calendar } from "lucide-react";

interface NavbarProps {
  onOpenBooking: (prefill?: { service?: string; branch?: string }) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const primaryBranch = businessData.branches[0];

  // Close mobile drawer on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Specialists", href: "#experience" },
    { label: "Lookbook", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Locations", href: "#locations" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-[#E8DFD3] py-2.5 sm:py-3 text-[#1F1C19] shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Coordinate Tag */}
        <Link href="/" className="group flex items-center gap-3 focus:outline-none">
          <div className="relative h-9 sm:h-10 w-24 sm:w-28 shrink-0">
            <Image
              src="/images/deepaks-logo.png"
              alt="Deepak's Spa Salon"
              fill
              priority
              sizes="140px"
              className="object-contain object-left"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-tight border-l border-[#D9CEBF] pl-3">
            <span className="text-[10px] tracking-[0.24em] uppercase font-sans font-medium text-[#9E4D2B]">
              Belagavi · Est. 2014
            </span>
            <span className="text-[11px] font-serif-luxury text-[#5C554D]">
              Unisex Hair &amp; Spa
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-7 text-sm font-sans">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#5C554D] hover:text-[#1F1C19] hover:underline underline-offset-4 decoration-[#9E4D2B] transition-colors text-[13px] tracking-wide font-normal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action CTAs */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href={`tel:${primaryBranch.phoneRaw}`}
            className="flex items-center gap-2 text-xs font-medium text-[#5C554D] hover:text-[#1F1C19] transition-colors py-1.5 px-2.5 rounded hover:bg-[#F3ECE2]"
            aria-label="Direct Phone Line"
          >
            <Phone className="w-3.5 h-3.5 text-[#9E4D2B]" />
            <span className="font-mono text-[12px]">{primaryBranch.phone}</span>
          </a>

          <button
            onClick={() => onOpenBooking()}
            className="btn-terracotta !py-2.5 !px-5 text-xs cursor-pointer shadow-xs"
          >
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center md:hidden gap-2">
          <button
            onClick={() => onOpenBooking()}
            className="btn-terracotta !py-1.5 !px-3 text-xs font-medium inline-flex items-center gap-1.5 shadow-xs"
          >
            <Calendar className="w-3 h-3" />
            <span>Book</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded text-[#1F1C19] hover:bg-[#F3ECE2] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] text-[#1F1C19] border-b border-[#E8DFD3] px-6 py-6 space-y-5 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2.5 font-serif-luxury text-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#1F1C19] hover:text-[#9E4D2B] py-2 border-b border-[#E8DFD3] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="btn-terracotta w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>

            <a
              href={`https://wa.me/${primaryBranch.whatsapp}?text=Hello%20Deepak's%20Spa%20Salon,%20I%20would%20like%20to%20inquire%20about%20an%20appointment.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full py-2.5 text-xs text-center flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Front Desk</span>
            </a>

            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <a
                href={`tel:${businessData.branches[0].phoneRaw}`}
                className="p-2.5 border border-[#E8DFD3] rounded bg-white text-center hover:border-[#9E4D2B] transition-colors"
              >
                <span className="block text-[10px] text-[#8A8175] uppercase">Tilakwadi</span>
                <span className="font-mono text-[11px] font-medium text-[#1F1C19]">
                  {businessData.branches[0].phone}
                </span>
              </a>
              <a
                href={`tel:${businessData.branches[1].phoneRaw}`}
                className="p-2.5 border border-[#E8DFD3] rounded bg-white text-center hover:border-[#9E4D2B] transition-colors"
              >
                <span className="block text-[10px] text-[#8A8175] uppercase">Nehru Nagar</span>
                <span className="font-mono text-[11px] font-medium text-[#1F1C19]">
                  {businessData.branches[1].phone}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
