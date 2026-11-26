"use client";

import { useState } from "react";
import BrandIntro from "@/components/BrandIntro";
import TopNotice from "@/components/TopNotice";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<{
    service?: string;
    branch?: string;
  }>({});

  const handleOpenBooking = (prefill?: { service?: string; branch?: string }) => {
    if (prefill) {
      setBookingPrefill(prefill);
    } else {
      setBookingPrefill({});
    }
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  return (
    <>
      {/* 0. Brand Intro Reveal Sequence */}
      <BrandIntro />

      <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {/* 1. Hours & Contact Banner */}
        <TopNotice />

        {/* 2. Editorial Header */}
        <Navbar onOpenBooking={handleOpenBooking} />

        {/* 3. Asymmetric Editorial Hero */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 4. Identity & Coordinates */}
        <TrustBar />

        {/* 5. Editorial Services Menu */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* 6. Philosophy, Atmosphere & Stylists */}
        <Experience />

        {/* 7. Studio Lookbook Gallery with Lightbox */}
        <Gallery />

        {/* 8. Verified Google Reviews */}
        <Reviews />

        {/* 9. Dual-Branch Studio Guide & Map/Facade Switcher */}
        <Location onOpenBooking={handleOpenBooking} />

        {/* 10. Frequently Asked Questions */}
        <FAQ />

        {/* 11. Final Reservation CTA */}
        <FinalCTA onOpenBooking={() => handleOpenBooking()} />

        {/* 12. Local SEO Footer */}
        <Footer />

        {/* 13. Mobile Bottom Action Bar */}
        <MobileActionBar onOpenBooking={() => handleOpenBooking()} />

        {/* 14. Reservation & WhatsApp Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={handleCloseBooking}
          prefill={bookingPrefill}
        />
      </main>
    </>
  );
}
