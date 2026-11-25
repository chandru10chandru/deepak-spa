import { businessData } from "@/lib/businessData";
import { Star, ExternalLink } from "lucide-react";

export default function Reviews() {
  const primaryBranch = businessData.branches[0];

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-primary)] font-medium mb-3">
              Verified Feedback
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
              Client impressions.
            </h2>
          </div>

          <div className="flex items-center gap-3.5 text-xs text-[var(--text-secondary)]">
            <div className="flex text-[#D97706] gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
              ))}
            </div>
            <span className="font-serif-luxury text-lg text-[var(--text-primary)] font-medium">4.2 ★</span>
            <span className="text-[var(--text-muted)]">Over 780 public Google Maps reviews</span>
          </div>
        </div>

        {/* Editorial Testimonials Grid (Hairline Dividers, Zero Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 divide-y md:divide-y-0 divide-[var(--border-subtle)]">
          {businessData.reviews.map((rev, index) => (
            <div
              key={index}
              className={`pt-8 md:pt-0 flex flex-col justify-between ${
                index % 2 === 1 ? "md:border-l md:border-[var(--border-subtle)] md:pl-12 lg:pl-16" : ""
              }`}
            >
              <div>
                <p className="font-serif-luxury text-xl sm:text-2xl text-[var(--text-primary)] leading-relaxed mb-6 font-normal">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <div>
                  <span className="font-medium text-[var(--text-primary)] block">
                    {rev.author}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] block mt-0.5">
                    {rev.source}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[var(--accent-primary)] text-[11px] font-medium block">
                    {rev.serviceMentioned}
                  </span>
                  {rev.stylistMentioned && (
                    <span className="text-[11px] text-[var(--text-muted)] block mt-0.5">
                      Stylist: {rev.stylistMentioned}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Link to Google Maps */}
        <div className="mt-16 pt-8 border-t border-[var(--border-subtle)] text-center">
          <a
            href={primaryBranch.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link cursor-pointer text-xs"
          >
            <span>Read all 780+ customer reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
