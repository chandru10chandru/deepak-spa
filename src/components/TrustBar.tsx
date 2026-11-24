import Image from "next/image";
import { businessData } from "@/lib/businessData";

export default function TrustBar() {
  const b1 = businessData.branches[0];
  const b2 = businessData.branches[1];

  return (
    <section id="about" className="py-20 lg:py-24 border-t border-[var(--border-subtle)] bg-[#F4EFEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Philosophy Statement */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium">
              The Salon &amp; Spa
            </p>

            <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] leading-[1.28] font-normal">
              We believe in unhurried appointments. <br />
              <span className="italic font-light text-[var(--text-secondary)]">
                A calm, sunlit space for haircuts, color craft, and private body therapies.
              </span>
            </h2>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl font-normal">
              Founded in 2014, Deepak’s Spa Salon was designed to offer Belagavi a quiet refuge from the everyday rush. 
              Our spa therapies and facials take place in dedicated private rooms upstairs, ensuring complete privacy away from the open styling stations.
            </p>

            {/* Studio Coordinates List (No Cards, Pure Editorial Alignment) */}
            <div className="pt-6 border-t border-[var(--border-medium)] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold block mb-1">
                  01 / {b1.name}
                </span>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {b1.address}, {b1.area}
                </p>
                <p className="text-[11px] text-[var(--accent-primary)] mt-1 font-medium">
                  {b1.landmark}
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold block mb-1">
                  02 / {b2.name}
                </span>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {b2.address}, {b2.area}
                </p>
                <p className="text-[11px] text-[var(--accent-primary)] mt-1 font-medium">
                  {b2.landmark}
                </p>
              </div>
            </div>
          </div>

          {/* Authentic Storefront Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-[#E8DFD3] border border-[var(--border-subtle)] shadow-sm">
              <Image
                src="/images/exterior.jpg"
                alt="Deepak's Spa Salon Storefront Entrance, RPD Cross Belagavi"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center filter brightness-[0.98]"
              />
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-3">
              Tilakwadi flagship storefront on RPD Cross with signature cursive illuminated signage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
