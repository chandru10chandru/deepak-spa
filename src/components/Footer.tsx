import Link from "next/link";
import Image from "next/image";
import { businessData } from "@/lib/businessData";
import { ExternalLink, Star, Navigation } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const b1 = businessData.branches[0];
  const b2 = businessData.branches[1];

  return (
    <footer className="border-t border-[#2F2A25] bg-[#1E1B18] text-[#A89F91] text-xs pt-16 pb-28 md:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2F2A25]">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block group focus:outline-none">
              <div className="relative h-12 w-28 mb-2">
                <Image
                  src="/images/deepaks-logo-light.png"
                  alt="Deepak's Spa Salon"
                  fill
                  sizes="140px"
                  className="object-contain object-left"
                />
              </div>
              <span className="font-serif-luxury text-xl sm:text-2xl text-[#FAF7F2] block group-hover:text-[#E8DFD3] transition-colors">
                Deepak’s Spa Salon
              </span>
              <span className="text-[10px] tracking-[0.24em] uppercase text-[#8A8175] block mt-1">
                Belagavi, Karnataka · Est. 2014
              </span>
            </Link>

            <p className="text-xs text-[#C4AD93] leading-relaxed max-w-sm pt-1 font-normal">
              Unisex hair artistry, therapeutic bodywork, and customized skincare across two dedicated Belagavi studios. 
              Open daily with complimentary consultations on all styling and wellness treatments.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <div className="flex text-[#D97706]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#D97706] text-[#D97706]" />
                ))}
              </div>
              <span className="text-xs text-[#FAF7F2] font-medium">4.2 ★</span>
              <a
                href={b1.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#8A8175] hover:text-[#C4AD93] underline underline-offset-2 transition-colors"
              >
                (780+ Google Reviews)
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-2.5">
            <span className="text-[11px] uppercase tracking-wider text-[#FAF7F2] font-semibold block mb-3">
              Navigation
            </span>
            <a href="#services" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              Hair Services
            </a>
            <a href="#services" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              Spa &amp; Bodywork
            </a>
            <a href="#services" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              Skin &amp; Facials
            </a>
            <a href="#about" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              About the Salon
            </a>
            <a href="#gallery" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              Studio Lookbook
            </a>
            <a href="#locations" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              Locations &amp; Hours
            </a>
            <a href="#faq" className="block text-[#C4AD93] hover:text-[#FAF7F2] transition-colors">
              FAQ &amp; Policies
            </a>
          </div>

          {/* Branch 1: Tilakwadi */}
          <div className="lg:col-span-3 space-y-2.5">
            <span className="text-[11px] uppercase tracking-wider text-[#FAF7F2] font-semibold block mb-3">
              01 / {b1.name}
            </span>
            <p className="text-xs text-[#C4AD93] leading-relaxed">
              {b1.address}, {b1.area}, {b1.city} — {b1.pincode}
            </p>
            <p className="text-[11px] text-[#C4AD93]/70">
              Landmark: {b1.landmark}
            </p>
            <div className="pt-2 space-y-1">
              <a
                href={`tel:${b1.phoneRaw}`}
                className="font-mono text-xs text-[#FAF7F2] hover:text-[#E8DFD3] transition-colors block"
              >
                Tel: {b1.phone}
              </a>
              <span className="text-[11px] text-[#8A8175] block">
                Hours: {b1.hours} ({b1.openDays})
              </span>
              <a
                href={b1.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-[#C4AD93] hover:text-[#FAF7F2] transition-colors pt-1"
              >
                <Navigation className="w-3 h-3 text-[#9E4D2B]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Branch 2: Nehru Nagar */}
          <div className="lg:col-span-3 space-y-2.5">
            <span className="text-[11px] uppercase tracking-wider text-[#FAF7F2] font-semibold block mb-3">
              02 / {b2.name}
            </span>
            <p className="text-xs text-[#C4AD93] leading-relaxed">
              {b2.address}, {b2.area}, {b2.city} — {b2.pincode}
            </p>
            <p className="text-[11px] text-[#C4AD93]/70">
              Landmark: {b2.landmark}
            </p>
            <div className="pt-2 space-y-1">
              <a
                href={`tel:${b2.phoneRaw}`}
                className="font-mono text-xs text-[#FAF7F2] hover:text-[#E8DFD3] transition-colors block"
              >
                Tel: {b2.phone}
              </a>
              <span className="text-[11px] text-[#8A8175] block">
                Hours: {b2.hours} ({b2.openDays})
              </span>
              <a
                href={b2.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-[#C4AD93] hover:text-[#FAF7F2] transition-colors pt-1"
              >
                <Navigation className="w-3 h-3 text-[#9E4D2B]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© {year} {businessData.legalName}. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a
              href={businessData.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C4AD93] hover:text-[#FAF7F2] transition-colors inline-flex items-center gap-1.5"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3 h-3 text-[#8A8175]" />
            </a>
            <a
              href={b1.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C4AD93] hover:text-[#FAF7F2] transition-colors inline-flex items-center gap-1.5"
            >
              <span>Google Maps Listing</span>
              <ExternalLink className="w-3 h-3 text-[#8A8175]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
