/**
 * Centralized Venue Photography Registry
 * -------------------------------------------------------------------------
 * All slots are populated with bespoke local WebP imagery inside `/public/images`
 * optimized for fast loading on older Android Chrome devices (zero external hotlinks).
 * To swap photography for a real prospect marquee, overwrite the WebP files in place
 * or update the matching `src` paths below.
 */

export type AspectPreset = "16/9" | "4/3" | "3/4";

export interface VenueAssetSlot {
  id: string;
  /** Local optimized asset path under /public (empty string falls back to clean frame). */
  src: string;
  /** Drop-in file path under /public */
  expectedPath: string;
  alt: string;
  label: string;
  sublabel: string;
  aspect: AspectPreset;
  dimensions: string;
  motif: "facade" | "canopy" | "interior" | "table" | "suite" | "stage";
}

export const venueAssets = {
  heroBackdrop: {
    id: "hero-backdrop",
    src: "/images/hero-marquee.webp",
    expectedPath: "/images/hero-marquee.webp",
    alt: "Illuminated stone and dark-bronze wedding marquee arrival portico at twilight along GT Road",
    label: "Main Exterior & Evening Portico",
    sublabel: "Grand Arrival — Kangniwala Corridor",
    aspect: "16/9",
    dimensions: "1920 × 1080 px",
    motif: "facade",
  },
  hallGrandMarquee: {
    id: "hall-grand-marquee",
    src: "/images/halls/grand-marquee.webp",
    expectedPath: "/images/halls/grand-marquee.webp",
    alt: "Clear-span Grand Marquee interior dressed with champagne drapery, chandeliers, and ivory reception tables for 1,200 guests",
    label: "Grand Marquee",
    sublabel: "1,200 Guests · Clear-Span Interior",
    aspect: "16/9",
    dimensions: "1600 × 900 px",
    motif: "interior",
  },
  hallCrystalBanquet: {
    id: "hall-crystal-banquet",
    src: "/images/halls/crystal-ac-banquet.webp",
    expectedPath: "/images/halls/crystal-ac-banquet.webp",
    alt: "Indoor Crystal AC Banquet hall with dark travertine walls, cascading ring chandeliers, and candlelight dining tables",
    label: "Crystal AC Banquet",
    sublabel: "500 Guests · Chandelier Ceiling",
    aspect: "16/9",
    dimensions: "1600 × 900 px",
    motif: "interior",
  },
  hallMehndiLawn: {
    id: "hall-mehndi-lawn",
    src: "/images/halls/mehndi-lawn.webp",
    expectedPath: "/images/halls/mehndi-lawn.webp",
    alt: "Enclosed outdoor Mehndi Lawn courtyard beneath warm fairy-light canopy swags with velvet lounge clusters and floral stage",
    label: "Mehndi Lawn",
    sublabel: "300 Guests · Open-Air Canopy",
    aspect: "16/9",
    dimensions: "1600 × 900 px",
    motif: "canopy",
  },
  galleryArrival: {
    id: "gallery-arrival",
    src: "/images/gallery/arrival-portico.webp",
    expectedPath: "/images/gallery/arrival-portico.webp",
    alt: "Symmetrical covered limestone valet arrival portico glowing warmly at dusk",
    label: "Arrival Portico",
    sublabel: "Night Exterior View",
    aspect: "16/9",
    dimensions: "1600 × 900 px",
    motif: "facade",
  },
  galleryChandelier: {
    id: "gallery-chandelier",
    src: "/images/gallery/chandelier-ceiling.webp",
    expectedPath: "/images/gallery/chandelier-ceiling.webp",
    alt: "Warm tiered crystal chandeliers suspended inside pleated dark charcoal acoustic ceiling coffers",
    label: "Chandelier Grid",
    sublabel: "Architectural Lighting",
    aspect: "4/3",
    dimensions: "1200 × 900 px",
    motif: "interior",
  },
  galleryMehndi: {
    id: "gallery-mehndi",
    src: "/images/gallery/mehndi-courtyard.webp",
    expectedPath: "/images/gallery/mehndi-courtyard.webp",
    alt: "Vertical twilight view down a candle-lined stone Mehndi courtyard aisle beneath warm fairy lights",
    label: "Mehndi Canopy",
    sublabel: "Courtyard Elevation",
    aspect: "3/4",
    dimensions: "900 × 1200 px",
    motif: "canopy",
  },
  galleryDining: {
    id: "gallery-dining",
    src: "/images/gallery/dining-corridor.webp",
    expectedPath: "/images/gallery/dining-corridor.webp",
    alt: "Ivory-linen Pakistani banquet dining table with saffron pulao, warm naan, and copper buffet chafers under candlelight",
    label: "Banquet Dining Layout",
    sublabel: "Dual-Side Service Flow",
    aspect: "16/9",
    dimensions: "1600 × 900 px",
    motif: "table",
  },
  gallerySuite: {
    id: "gallery-suite",
    src: "/images/gallery/bridal-suite.webp",
    expectedPath: "/images/gallery/bridal-suite.webp",
    alt: "Private walnut and limestone bridal waiting suite with arched brass vanity mirror and ivory lounge seating",
    label: "Bridal Suite",
    sublabel: "Private Preparation Lounge",
    aspect: "4/3",
    dimensions: "1200 × 900 px",
    motif: "suite",
  },
  galleryStage: {
    id: "gallery-stage",
    src: "/images/gallery/stage-elevation.webp",
    expectedPath: "/images/gallery/stage-elevation.webp",
    alt: "Symmetrical recessed limestone wedding stage arches styled with white garden roses, orchids, and ivory couple sofa",
    label: "Stage Elevation",
    sublabel: "Floral & Carpentry Rigging",
    aspect: "4/3",
    dimensions: "1200 × 900 px",
    motif: "stage",
  },
} as const satisfies Record<string, VenueAssetSlot>;

export type VenueAssetKey = keyof typeof venueAssets;
