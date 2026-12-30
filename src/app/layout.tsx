import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { venueConfig } from "@/config/venueConfig";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0D0D0D",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(venueConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${venueConfig.brand.name} — ${venueConfig.brand.tagline}`,
    template: `%s | ${venueConfig.brand.name}`,
  },
  description: venueConfig.brand.heroLead,
  keywords: [
    venueConfig.brand.name,
    "Gujranwala wedding marquee",
    "GT Road banquet hall",
    "Kangniwala wedding venue",
    "Punjab One-Dish marquee",
    "Section 236CB event quote calculator",
  ],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: venueConfig.brand.name,
    title: `${venueConfig.brand.name} — ${venueConfig.brand.tagline}`,
    description: venueConfig.brand.heroLead,
    url: venueConfig.siteUrl,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: `${venueConfig.brand.name} — ${venueConfig.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${venueConfig.brand.name} — ${venueConfig.brand.tagline}`,
    description: venueConfig.brand.heroLead,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: venueConfig.brand.name,
    description: venueConfig.brand.heroLead,
    url: venueConfig.siteUrl,
    telephone: venueConfig.contact.phoneDisplay,
    email: venueConfig.contact.email,
    maximumAttendeeCapacity: Math.max(...venueConfig.halls.map((h) => h.maxGuests)),
    address: {
      "@type": "PostalAddress",
      streetAddress: venueConfig.location.addressLine,
      addressLocality: venueConfig.brand.city,
      addressRegion: venueConfig.brand.province,
      addressCountry: venueConfig.brand.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: venueConfig.location.demoCoordinates.latitude,
      longitude: venueConfig.location.demoCoordinates.longitude,
    },
    openingHours: "Mo-Su 12:00-21:30",
    priceRange: "PKR 1,400 – 5,200 / head (indicative)",
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#0D0D0D] text-[#F5F1E8] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
