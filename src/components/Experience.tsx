import Image from "next/image";
import { businessData } from "@/lib/businessData";

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 relative bg-[#F4EFEB] border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          {/* Narrative Left */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium">
              The Atmosphere &amp; Space
            </p>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-normal text-[var(--text-primary)] tracking-tight leading-[1.18]">
              Designed for quiet, <br />
              <span className="italic font-light text-[var(--accent-primary)]">built for craft.</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal">
              Our Belagavi spaces are organized with intention. The hair styling floor is open, bright, and ventilated, 
              centered around signature arched halo mirrors and ergonomic leather seating. 
            </p>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal">
              For spa therapies, bodywork, and facial treatments, clients are escorted upstairs to dedicated private suites. 
              These rooms are acoustically separated from the main floor, creating a quiet space with gentle lighting and soft aromatherapy.
            </p>

            {/* Hygiene Details in Open Typography */}
            <div className="pt-6 border-t border-[var(--border-medium)] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="font-serif-luxury text-base text-[var(--text-primary)] block mb-1">
                  Instrument Sanitization
                </span>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-normal">
                  Shears, clipper guards, and manicure implements undergo medical-grade disinfection between every appointment.
                </p>
              </div>

              <div>
                <span className="font-serif-luxury text-base text-[var(--text-primary)] block mb-1">
                  Fresh Linens
                </span>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-normal">
                  Single-use headrest covers, sanitized towels, and fresh spa linens prepared individually for each guest.
                </p>
              </div>
            </div>
          </div>

          {/* Architectural Image Right */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-[#EAE5DD] border border-[var(--border-subtle)] shadow-sm">
              <Image
                src="/images/interior-stations.jpg"
                alt="Styling bays with arched halo mirrors at Deepak's Spa Salon Belagavi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center filter brightness-[0.98]"
              />
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-3">
              Styling bays at our Tilakwadi flagship featuring signature illuminated halo mirrors.
            </p>
          </div>
        </div>

        {/* Team & Specialists Section (Open Layout, Zero Card Containers) */}
        <div className="border-t border-[var(--border-medium)] pt-16">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-2">
              The Specialists
            </p>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[var(--text-primary)]">
              Stylists commended by name.
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-2 font-normal">
              Clients regularly mention our senior team members across Google Maps reviews for their patient consultations, precision haircuts, and texture care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[var(--border-medium)]">
            {businessData.verifiedStylists.map((stylist, index) => (
              <div
                key={stylist.name}
                className={`pt-6 md:pt-0 ${index > 0 ? "md:pl-8" : ""}`}
              >
                <div className="flex items-baseline justify-between mb-1">
                  <h4 className="font-serif-luxury text-xl text-[var(--text-primary)]">
                    {stylist.name}
                  </h4>
                  <span className="text-[10px] tracking-wider uppercase text-[var(--accent-primary)] font-mono font-medium">
                    Specialist
                  </span>
                </div>

                <p className="text-xs text-[var(--text-muted)] mb-4">
                  {stylist.role}
                </p>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic border-t border-[var(--border-subtle)] pt-4 font-normal">
                  &ldquo;{stylist.praise}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
