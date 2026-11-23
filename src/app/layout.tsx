import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { businessData } from "@/lib/businessData";
import SmoothScroll from "@/components/SmoothScroll";

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0908",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://deepaksspasalon.com"),
  title: "Deepak’s Spa Salon · Unisex Hair, Skin & Spa in Belagavi",
  description:
    "Unisex salon and spa with branches in Tilakwadi and Nehru Nagar, Belagavi. Haircuts, coloring, keratin smoothing, deep tissue massage, and facial skincare. 4.2★ on Google with 780+ verified reviews.",
  keywords: [
    "Deepak's Spa Salon",
    "salon in Belagavi",
    "salon in Tilakwadi",
    "spa Belgaum",
    "hair salon RPD cross",
    "keratin treatment Belagavi",
    "unisex salon Belgaum",
    "deep tissue massage Belagavi",
    "Deepak salon Belgaum",
  ],
  authors: [{ name: "Deepak’s Spa Salon" }],
  creator: "Deepak’s Spa Salon",
  publisher: "Deepak’s Spa Salon",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://deepaksspasalon.com",
    title: "Deepak’s Spa Salon · Unisex Hair & Spa Belagavi",
    description:
      "Unisex salon and spa in Tilakwadi and Nehru Nagar, Belagavi. 4.2★ on Google with 780+ verified reviews.",
    siteName: businessData.name,
    images: [
      {
        url: "/images/interior-stations.jpg",
        width: 1200,
        height: 630,
        alt: "Deepak’s Spa Salon Interior Styling Stations, Belagavi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepak’s Spa Salon · Belagavi",
    description:
      "Hair, skin, and restorative spa care in Tilakwadi and Nehru Nagar, Belagavi.",
    images: ["/images/interior-stations.jpg"],
  },
  alternates: {
    canonical: "https://deepaksspasalon.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const primaryBranch = businessData.branches[0];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["HairSalon", "DaySpa", "HealthAndBeautyBusiness"],
    "@id": "https://deepaksspasalon.com/#salon",
    name: businessData.name,
    alternateName: businessData.legalName,
    description: businessData.heroSubheadline,
    url: "https://deepaksspasalon.com",
    telephone: primaryBranch.phoneRaw,
    priceRange: "₹₹",
    image: "https://deepaksspasalon.com/images/interior-stations.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: primaryBranch.address,
      addressLocality: primaryBranch.area,
      addressRegion: "Karnataka",
      postalCode: primaryBranch.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: primaryBranch.coordinates.lat,
      longitude: primaryBranch.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "21:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: businessData.metrics.rating.toString(),
      bestRating: "5",
      worstRating: "1",
      ratingCount: businessData.metrics.reviewCount.toString(),
    },
    sameAs: [
      businessData.social.facebook,
      primaryBranch.mapsUrl,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
