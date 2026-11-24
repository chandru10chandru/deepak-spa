"use client";

import Image from "next/image";
import { businessData } from "@/lib/businessData";
import { ArrowRight, Star, MessageCircle } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const primaryBranch = businessData.branches[0];

  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden pt-20 pb-20 sm:pt-24 sm:pb-24">
      {/* Authentic Full-Bleed Salon Background Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/interior-stations.jpg"
          alt="Deepak's Spa Salon Interior Styling Stations with Arched Halo Mirrors, Belagavi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.40] contrast-[1.05]"
        />
        {/* Subtle Ambient Shader Lighting behind Content */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[580px] h-[300px] rounded-full bg-gradient-to-r from-[#9E4D2B]/20 via-[#D97706]/20 to-[#9E4D2B]/15 filter blur-[90px] pointer-events-none" />

        {/* Architectural Vignette & Gradients for High Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161412] via-[#161412]/50 to-[#161412]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#161412]/80 via-transparent to-[#161412]/80" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Location Eyebrow */}
        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#D9CEBF] font-medium mb-5">
          <span className="font-mono text-[10px] text-[#A89F91]">[ 01 / FLAGSHIP ]</span>
          <span className="text-[#8A8175]">·</span>
          <span>Tilakwadi &amp; Nehru Nagar · Belagavi</span>
        </div>

        {/* Master Editorial Headline */}
        <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.12] max-w-4xl mb-6">
          Hair, skin &amp; restorative <br />
          <span className="italic font-light text-[#E8DFD3]">
            spa care in Belagavi.
          </span>
        </h1>

        {/* Grounded Brand Narrative */}
        <p className="font-sans text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          An established unisex salon and day spa. Offering precision haircuts, personalized coloring, 
          keratin smoothing, therapeutic bodywork, and skincare across two quiet studios in Belagavi.
        </p>

        {/* Direct Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-12">
          <button
            onClick={onOpenBooking}
            className="btn-terracotta cursor-pointer inline-flex items-center justify-center gap-2.5 w-full sm:w-auto text-xs sm:text-sm font-medium shadow-md !py-3.5 !px-7"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#services"
            className="inline-flex items-center justify-center text-xs sm:text-sm font-medium px-6 py-3.5 rounded-[2px] text-white border border-white/30 hover:border-white hover:bg-white/10 transition-colors w-full sm:w-auto"
          >
            <span>View Salon Menu</span>
          </a>

          <a
            href={`https://wa.me/${primaryBranch.whatsapp}?text=Hello%20Deepak's%20Spa%20Salon,%20I%20would%20like%20to%20inquire%20about%20an%20appointment.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium px-5 py-3.5 rounded-[2px] text-white/90 hover:text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-colors w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Minimal Verified Reassurance Line */}
        <div className="pt-7 border-t border-white/15 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-white/70">
          <div className="flex items-center gap-1.5">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-white font-medium">4.2 ★</span>
            <span>(780+ Google Reviews)</span>
          </div>

          <span className="hidden sm:inline text-white/30">·</span>
          <span>Two Belagavi Studios</span>

          <span className="hidden sm:inline text-white/30">·</span>
          <span>Dedicated Private Spa Suites</span>

          <span className="hidden sm:inline text-white/30">·</span>
          <span>Open Daily 10 AM – 9 PM</span>
        </div>
      </div>
    </section>
  );
}
