"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function BrandIntro() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    // Extended cinematic duration (~4.3s breathe time before fade)
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 4200);

    // Unmount after fade transition (~4.9s total)
    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 4900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const skipIntro = () => {
    setFading(true);
    setTimeout(() => {
      setVisible(false);
    }, 280);
  };

  if (!visible) return null;

  return (
    <div
      onClick={skipIntro}
      role="banner"
      aria-label="Welcome to Deepak's Spa Salon"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF7F2] select-none cursor-pointer overflow-hidden min-h-[100dvh] w-full px-4 sm:px-6 transition-all duration-700 ease-out ${
        fading
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, #FFFFFF 0%, #FAF7F2 65%, #F0EAE1 100%)",
      }}
    >
      {/* Soft warm ambient lighting glow */}
      <div className="absolute inset-0 bg-radial from-amber-100/25 via-transparent to-black/[0.02] pointer-events-none" />

      {/* Main Animated Logo Container */}
      <div className="relative flex flex-col items-center justify-center w-full max-w-lg z-10">
        {/* Soft Ambient Light Halo behind Logo */}
        <div className="absolute w-[280px] sm:w-[380px] h-[160px] rounded-full bg-gradient-to-r from-amber-200/30 via-orange-100/40 to-amber-200/30 filter blur-3xl pointer-events-none" />

        {/* Zooming Logo Wrapper with Extended 4.5s Easing */}
        <div className="relative animate-intro-zoom flex items-center justify-center w-full">
          <div className="relative w-[78vw] max-w-[280px] sm:max-w-[380px] md:max-w-[440px] overflow-hidden p-2 rounded-sm">
            {/* The Authentic Brand Logo */}
            <Image
              src="/images/deepaks-logo.png"
              alt="Deepak's Spa Salon Logo"
              width={540}
              height={308}
              priority
              className="w-full h-auto object-contain block mx-auto drop-shadow-sm"
            />

            {/* Shining Light Beam: Sweeps smoothly from left to right */}
            <div
              className="absolute inset-y-0 w-3/4 pointer-events-none animate-shine-flow"
              style={{
                background:
                  "linear-gradient(115deg, transparent 15%, rgba(255,255,255,0) 35%, rgba(255,255,255,0.75) 48%, rgba(255,215,0,0.55) 52%, rgba(255,255,255,0.95) 54%, rgba(255,255,255,0) 65%, transparent 85%)",
                mixBlendMode: "overlay",
              }}
            />

            {/* Specular high-intensity glint beam */}
            <div
              className="absolute inset-y-0 w-1/2 pointer-events-none animate-shine-flow"
              style={{
                background:
                  "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.95) 50%, rgba(255,255,255,0) 58%, transparent 75%)",
                mixBlendMode: "color-dodge",
              }}
            />
          </div>
        </div>

        {/* Brand Coordinates & Understated Subtitle */}
        <div className="mt-5 sm:mt-6 text-center">
          <div className="w-12 sm:w-16 h-[1.5px] bg-[#D9CEBF] mx-auto mb-3" />
          <p className="text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.3em] text-[#8A8175] font-sans font-medium">
            Tilakwadi &amp; Nehru Nagar · Belagavi
          </p>
        </div>
      </div>

      {/* Subtle Skip Affordance */}
      <div className="absolute bottom-6 sm:bottom-8 text-center pointer-events-none">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#A89F91]/75 font-sans">
          Tap anywhere to enter
        </span>
      </div>
    </div>
  );
}
