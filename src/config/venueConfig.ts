/**
 * Single-Source Venue Configuration
 * -------------------------------------------------------------------------
 * Rebrand this entire showcase for ANY Gujranwala marquee or banquet hall
 * (e.g., MD Palace, Heaven Castle, Rida Marquees, Adam Palace) in under
 * 5 minutes by editing this file + swapping image paths in `src/config/assets.ts`.
 *
 * Zero venue names, phone numbers, rates, or addresses are hardcoded in JSX.
 */

export type TaxBaseMode = "total" | "food";
export type EventTypeId = "mehndi" | "barat" | "walima" | "corporate";
export type HallId = "grand-marquee" | "crystal-ac-banquet" | "mehndi-lawn";
export type MenuTierId = "standard" | "mid-range" | "signature-mutton" | "royal-buffet";
export type StageTierId = "basic" | "signature" | "bespoke";

export interface HallSpec {
  label: string;
  value: string;
}

export interface HallConfig {
  id: HallId;
  name: string;
  shortName: string;
  maxGuests: number;
  recommendedRange: string;
  setting: "Indoor Marquee" | "Indoor Climate-Controlled" | "Open-Air Courtyard";
  summary: string;
  highlights: string[];
  specs: HallSpec[];
  bestFor: EventTypeId[];
  parkingCars: number;
  assetKey: "hallGrandMarquee" | "hallCrystalBanquet" | "hallMehndiLawn";
}

export interface MenuTierConfig {
  id: MenuTierId;
  name: string;
  subtitle: string;
  pricePerHead: number;
  recommended?: boolean;
  setupGroup: "one-dish" | "courtyard-and-corporate";
  complianceLabel: string;
  inclusions: string[];
  note: string;
}

export interface StageTierConfig {
  id: StageTierId;
  name: string;
  price: number;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingStepSummary {
  number: string;
  title: string;
  detail: string;
}

export const venueConfig = {
  /** Flag shown subtly in config notes & footer legal baseline */
  isDemoShowcase: true,
  inquiryPrefix: "QEN",

  brand: {
    name: "Qasr-e-Noor Grand",
    wordmarkPrimary: "Qasr-e-Noor",
    wordmarkSecondary: "Grand",
    monogram: "QEN",
    tagline: "Luxury Wedding Marquee & Banquet Estates, Gujranwala",
    heroHeadline: "Private Wedding & Banquet Estates on GT Road, Gujranwala",
    heroLead:
      "Three climate-managed spaces for 100 to 1,200 guests, transparent PKR per-head estimates with FBR Section 236CB breakdown, and Punjab One-Dish compliant planning.",
    footerStatement:
      "Architectural marquee and banquet estates along the Kangniwala Corridor — built for decisive family visits, transparent PKR budgeting, and punctual 10:00 PM hosting.",
    city: "Gujranwala",
    province: "Punjab",
    country: "PK",
    seasonGuidance: "Peak shaadi season runs October through February — families typically lock dates 6 to 9 months ahead.",
  },

  /**
   * DEMO SHOWCASE LOCATION & CONTACT PLACEHOLDERS
   * Replace with the real venue's verified contact details before live deployment.
   * Never ship placeholder numbers to a paying client.
   */
  location: {
    // Demo showcase location — replace on rebrand
    addressLine: "GT Road, Kangniwala Corridor",
    cityRegion: "Gujranwala, Punjab, Pakistan",
    fullAddress: "GT Road, Kangniwala Corridor, Gujranwala, Punjab",
    corridorNote: "Main GT Road frontage with dedicated entry/exit lanes and 250-car valet compound.",
    // General GT Road Kangniwala corridor embed (no private rival marquee pin)
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=GT+Road+Kangniwala+Gujranwala+Punjab+Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=GT+Road+Kangniwala+Corridor+Gujranwala+Punjab",
    demoCoordinates: {
      latitude: 32.1877,
      longitude: 74.1945,
    },
  },

  contact: {
    // DEMO PLACEHOLDERS — international format without '+' for wa.me links
    phoneDisplay: "+92 300 0000000",
    phoneHref: "tel:+923000000000",
    whatsappNumber: "923000000000",
    whatsappDisplay: "+92 300 0000000",
    email: "events@qasrenoor-demo.example",
    deskHours: "Daily, 12:00 PM – 9:30 PM PKT",
    visitHours: "Private family tours by appointment, 1:00 PM – 7:00 PM",
    socials: [
      { label: "Instagram", href: "https://instagram.com", handle: "@qasrenoor.demo" },
      { label: "Facebook", href: "https://facebook.com", handle: "Qasr-e-Noor Grand (Demo)" },
    ],
  },

  webhook: {
    url: process.env.NEXT_PUBLIC_SHEET_WEBHOOK_URL ?? "",
  },

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://qasr-e-noor-grand.vercel.app",

  attribution: {
    prefix: "Demo Showcase Built by",
    studioName: "JUNXION",
    studioUrl: "https://junxion.dev",
  },

  navigation: [
    { label: "Halls", href: "/#halls" },
    { label: "Packages", href: "/#packages" },
    { label: "Compliance", href: "/#compliance" },
    { label: "Gallery", href: "/#gallery" },
    { label: "FAQ", href: "/#faq" },
  ],

  eventTypes: [
    { id: "barat" as EventTypeId, label: "Barat", note: "Formal dinner & rukhsati" },
    { id: "walima" as EventTypeId, label: "Walima", note: "Family reception & dining" },
    { id: "mehndi" as EventTypeId, label: "Mehndi", note: "Courtyard stage & lounge" },
    { id: "corporate" as EventTypeId, label: "Corporate", note: "Dinners, AGMs & summits" },
  ],

  halls: [
    {
      id: "grand-marquee",
      name: "Grand Marquee",
      shortName: "Grand Marquee",
      maxGuests: 1200,
      recommendedRange: "450 – 1,200 guests",
      setting: "Indoor Marquee",
      summary:
        "Clear-span main hall engineered for high-attendance Barat and Walima receptions with acoustic ceiling draping, dual buffet service corridors, and rapid valet turnover.",
      highlights: [
        "Bridal suite with private washroom and family waiting lounge",
        "Dedicated valet desk and compound parking for 250 cars",
        "Acoustic wall draping tuned for clear speech and soft audio",
        "Central ducted climate control with standby diesel power bank",
      ],
      specs: [
        { label: "Capacity", value: "1,200 max" },
        { label: "Climate", value: "Ducted AC / Heating" },
        { label: "Parking", value: "250 cars + valet" },
        { label: "Suite", value: "Private bridal suite" },
      ],
      bestFor: ["barat", "walima", "corporate"],
      parkingCars: 250,
      assetKey: "hallGrandMarquee",
    },
    {
      id: "crystal-ac-banquet",
      name: "Crystal AC Banquet",
      shortName: "Crystal Banquet",
      maxGuests: 500,
      recommendedRange: "180 – 500 guests",
      setting: "Indoor Climate-Controlled",
      summary:
        "Fully enclosed stone-and-glass banquet hall suited to mid-size family receptions, winter Nikkahs, and corporate dinners that demand silent air-conditioning and lobby privacy.",
      highlights: [
        "Full indoor climate control with zoned ceiling diffusers",
        "Recessed chandelier ceiling grid with warm dimmer scenes",
        "Pre-function lounge foyer for elder seating and guest welcome",
        "Step-free entry ramp from main portico to dining floor",
      ],
      specs: [
        { label: "Capacity", value: "500 max" },
        { label: "Climate", value: "Full indoor AC" },
        { label: "Ceiling", value: "Chandelier grid" },
        { label: "Entry", value: "Lounge foyer + ramp" },
      ],
      bestFor: ["walima", "barat", "corporate"],
      parkingCars: 120,
      assetKey: "hallCrystalBanquet",
    },
    {
      id: "mehndi-lawn",
      name: "Mehndi Lawn",
      shortName: "Mehndi Lawn",
      maxGuests: 300,
      recommendedRange: "100 – 300 guests",
      setting: "Open-Air Courtyard",
      summary:
        "Enclosed garden courtyard prepared for evening Mehndi, Dholki, and intimate Nikkah ceremonies under warm suspended canopy lighting with low-profile lounge seating.",
      highlights: [
        "Overhead warm fairy-light canopy wired to backup power",
        "Raised masonry stage courtyard for family seating & dance floor",
        "Perimeter hedged privacy wall away from GT Road traffic",
        "Flexible lounge clusters with separate tea and dessert bay",
      ],
      specs: [
        { label: "Capacity", value: "300 max" },
        { label: "Setting", value: "Open-air courtyard" },
        { label: "Lighting", value: "Fairy-light canopy" },
        { label: "Seating", value: "Stage + lounge bays" },
      ],
      bestFor: ["mehndi", "corporate"],
      parkingCars: 80,
      assetKey: "hallMehndiLawn",
    },
  ] satisfies HallConfig[],

  /**
   * Indicative 2026 Gujranwala PKR per-head menu benchmarks.
   * Update figures here to instantly propagate across `/`, `/book`, Quote Card & WhatsApp text.
   */
  menuTiers: [
    {
      id: "standard",
      name: "Standard",
      subtitle: "Dal / Chicken Classic",
      pricePerHead: 1400,
      setupGroup: "one-dish",
      complianceLabel: "One-Dish Compliant",
      inclusions: [
        "1 Chicken Qorma or Karahi (salan)",
        "1 Chicken Biryani or Chana Pulao (rice)",
        "Fresh seasonal salad & mint raita",
        "Tandoori roti, naan & roghni naan",
        "1 traditional sweet (Kheer or Zarda)",
        "Chilled soft drinks & mineral water",
      ],
      note: "Built for punctual Barat/Walima hosting with clean One-Dish compliance.",
    },
    {
      id: "mid-range",
      name: "Mid-Range AC Banquet",
      subtitle: "Upgraded Chicken / Pulao Service",
      pricePerHead: 2400,
      setupGroup: "one-dish",
      complianceLabel: "One-Dish Compliant",
      inclusions: [
        "Choice of Chicken Badami Qorma or White Handi",
        "Kabuli or Chicken Yakhni Pulao (rice)",
        "Russian / seasonal salad bar & zeera raita",
        "Assorted live tandoor naan basket",
        "1 plated sweet (Shahi Tukray or Hot Gulab Jamun)",
        "Soft drinks, mineral water & welcome green tea",
      ],
      note: "Includes linen table service and dedicated dining floor stewards.",
    },
    {
      id: "signature-mutton",
      name: "Signature Mutton",
      subtitle: "Most Selected Family Menu",
      pricePerHead: 3350,
      recommended: true,
      setupGroup: "one-dish",
      complianceLabel: "One-Dish Compliant",
      inclusions: [
        "Whole-cut Mutton Qorma or Kunna (1 salan)",
        "Fragrant Mutton/Chicken Dum Biryani or Pulao",
        "Curated salad counter & yogurt raita",
        "Live tandoor: Roghni, Kalonji & Garlic naan",
        "1 signature dessert (Gajar Halwa or Kulfi Falooda)",
        "Chilled beverages, water & post-dinner Kashmiri chai",
      ],
      note: "Benchmark favorite for Gujranwala Barat and Walima families balancing taste and per-head value.",
    },
    {
      id: "royal-buffet",
      name: "Royal Grand Buffet",
      subtitle: "Premium Cuts & Corporate Gala",
      pricePerHead: 5200,
      setupGroup: "courtyard-and-corporate",
      complianceLabel: "Corporate / Adapted One-Dish*",
      inclusions: [
        "Premium Desi-Ghee Mutton & Roast presentation*",
        "Saffron Basmati Pulao / Dum Biryani counter",
        "Artisanal salad display & live condiments",
        "Live tandoor specialty breads & table service",
        "Chef-finished seasonal dessert station",
        "Beverage lounge, mocktail bar & espresso/chai",
      ],
      note: "*For Punjab wedding events, courses strictly map to the statutory One-Dish allowance. Multi-course layout applies to eligible corporate/non-marriage gatherings.",
    },
  ] satisfies MenuTierConfig[],

  pricingAddons: {
    generator: {
      label: "Standby Diesel Generator Backup",
      minHours: 0,
      maxHours: 6,
      defaultHours: 5,
      ratePerHour: 8000,
      benchmarkNote: "Typical Gujranwala 2026 benchmark: PKR 6,000 – 12,000/hr depending on load and diesel price.",
    },
    stageTiers: [
      {
        id: "basic",
        name: "Basic",
        price: 85000,
        description: "Architectural backdrop panel, couple sofa, warm uplights, and aisle markers.",
      },
      {
        id: "signature",
        name: "Signature",
        price: 180000,
        description: "Layered drapery facade, fresh seasonal floral crest, walkway stands, and entry arch.",
      },
      {
        id: "bespoke",
        name: "Bespoke",
        price: 320000,
        description: "Custom carpentry stage elevation, dense fresh florals, ceiling rigging, and custom lighting.",
      },
    ] satisfies StageTierConfig[],
  },

  /**
   * FBR Section 236CB Advance Income Tax Configuration
   * Switch `defaultAppliesTo` between `"total"` and `"food"` to update every
   * formula, label, quote receipt, and WhatsApp summary automatically.
   */
  tax: {
    section236CB: {
      filerRate: 0.1,
      nonFilerRate: 0.2,
      defaultAppliesTo: "total" as TaxBaseMode,
      label: "Section 236CB Advance Income Tax",
      helperNote:
        "Section 236CB advance income tax — typically adjustable in annual return with CNIC/NTN invoice; verify prevailing rate and billing base with the hall's tax advisor.",
    },
  },

  defaults: {
    eventType: "barat" as EventTypeId,
    hallId: "grand-marquee" as HallId,
    guestCount: 350,
    minGuests: 100,
    maxGuests: 1200,
    guestPresets: [150, 250, 350, 500, 800, 1200],
    menuTierId: "signature-mutton" as MenuTierId,
    generatorHours: 5,
    stageTierId: "basic" as StageTierId,
    isFiler: true,
  },

  areas: [
    "Model Town",
    "DC Colony",
    "Citi Housing",
    "Rahwali Cantt",
    "Satellite Town",
    "Peoples Colony",
    "Other",
  ],

  /** Peak shaadi season months (1-indexed: Oct=10, Nov=11, Dec=12, Jan=1, Feb=2) */
  peakSeasonMonths: [10, 11, 12, 1, 2],

  compliance: {
    actName: "Punjab Marriage Functions Act 2016",
    summary:
      "Every wedding event hosted on our premises follows provincial district guidelines enforced across Gujranwala so families never face last-minute interruptions.",
    oneDishItems: [
      "1 curry / salan dish",
      "1 rice dish (biryani or pulao)",
      "Salad & raita",
      "Roti / naan",
      "1 sweet dish",
      "Soft drinks / hot & cold beverages",
    ],
    schedule: [
      { time: "6:30 PM", event: "Guest Reception & Welcome Drinks" },
      { time: "8:15 PM", event: "One-Dish Dinner Service Opens" },
      { time: "9:45 PM", event: "Rukhsati & Hall Departure" },
      { time: "10:00 PM", event: "Statutory Lights-Off & Closing" },
    ],
    restrictions: [
      "Strict 10:00 PM closing limit across Punjab public wedding venues.",
      "No fireworks, aerial firing, crackers, or public street illuminations.",
      "No public display or exhibition of dowry (jahez) on site.",
    ],
  },

  bookingProcess: [
    {
      number: "01",
      title: "Build Your Estimate",
      detail: "Pick hall, guest count, menu benchmark, backup hours, and Filer/Non-Filer tax status online in under 90 seconds.",
    },
    {
      number: "02",
      title: "Share With Family",
      detail: "Download the clean ink-saving PDF or copy the formatted summary straight into your family WhatsApp group.",
    },
    {
      number: "03",
      title: "Private GT Road Visit",
      detail: "Walk the selected hall, taste menu options, and verify standby generator load and parking entry lanes in person.",
    },
    {
      number: "04",
      title: "Lock Your Date Formally",
      detail: "Sign a transparent One-Dish compliant schedule with itemized CNIC/NTN Section 236CB tax invoicing.",
    },
  ] satisfies BookingStepSummary[],

  reliabilityHighlights: [
    { label: "Valet & Compound", value: "250-car dedicated parking off GT Road" },
    { label: "Power Continuity", value: "Metered diesel standby generator bank" },
    { label: "Peak Shaadi Window", value: "Book Oct – Feb dates 6 – 9 months ahead" },
  ],

  faqs: [
    {
      id: "tax-236cb",
      question: "How does Section 236CB advance tax work for Filer vs. Non-Filer families?",
      answer:
        "Under FBR Section 236CB, venues collect advance income tax at 10% for Active Taxpayers (Filers) and 20% for Non-Filers. It appears transparently in our quote wizard before you visit so there are no surprises at signing. With a proper CNIC/NTN tax invoice, Filers can typically adjust this amount in their annual income tax return. Always confirm prevailing rates and billing base with the hall's tax advisor.",
    },
    {
      id: "generator-billing",
      question: "How is backup diesel generator usage billed?",
      answer:
        "Grid outages can disrupt air-conditioning and dining lighting. Standby generator runtime is quoted hourly (0 to 6 hours, indicative PKR 8,000/hr in our estimator; typical Gujranwala 2026 range runs PKR 6,000–12,000/hr depending on load and diesel rates) so families only pay for hours required during their event.",
    },
    {
      id: "date-hold-policy",
      question: "Does submitting the quote wizard book my date or charge an advance?",
      answer:
        "No. Submitting an estimate generates an Inquiry ID and a free tentative date-hold request. No online card or advance payment is required to check dates or schedule a private family walkthrough. Final confirmation happens only after your in-person visit and signed contract.",
    },
    {
      id: "peak-season-window",
      question: "When should we reserve for peak winter shaadi season (Oct–Feb)?",
      answer:
        "Weekend Barat and Walima slots in November, December, and January fill earliest across the Kangniwala Corridor. We recommend initiating your walkthrough 6 to 9 months before a peak-season wedding, and 3 to 4 months ahead for Mehndi nights or weekday receptions.",
    },
    {
      id: "outside-vendors",
      question: "Are outside decor specialists, photographers, or caterers permitted?",
      answer:
        "Photographers, videographers, and bridal stylists are welcome with prior gate-pass registration. Outside floral/stage decorators can coordinate rigging inside the approved curfew setup window. Catering is handled in-house to guarantee hygiene, service pacing, and Punjab One-Dish compliance.",
    },
    {
      id: "ten-pm-curfew",
      question: "How strictly is the 10:00 PM closing limit observed?",
      answer:
        "Strictly, in compliance with the Punjab Marriage Functions Act 2016 enforced by the Gujranwala district administration. Our standard evening schedule opens reception at 6:30 PM, dinner service at 8:15 PM, and rukhsati at 9:45 PM for a dignified, unhurried close before 10:00 PM.",
    },
    {
      id: "elders-parking",
      question: "Is there step-free access for elders and dedicated valet parking?",
      answer:
        "Yes. The GT Road frontage includes a covered drop-off portico, step-free entry ramps into the banquet and marquee foyers, a dedicated bridal and family waiting suite, and managed valet service inside our 250-car enclosed compound.",
    },
  ] satisfies FaqItem[],

  galleryCaptions: [
    {
      id: "grand-arrival",
      assetKey: "galleryArrival" as const,
      title: "Covered Arrival Portico",
      hall: "Grand Marquee",
      detail: "Direct valet drop-off lane off GT Road, Kangniwala Corridor",
      layoutClass: "md:col-span-7",
    },
    {
      id: "chandelier-detail",
      assetKey: "galleryChandelier" as const,
      title: "Chandelier Ceiling & Acoustics",
      hall: "Crystal AC Banquet",
      detail: "Warm recessed lighting tuned for evening photography",
      layoutClass: "md:col-span-5",
    },
    {
      id: "mehndi-courtyard",
      assetKey: "galleryMehndi" as const,
      title: "Evening Canopy Courtyard",
      hall: "Mehndi Lawn",
      detail: "Fairy-light ceiling grid for 100–300 guest celebrations",
      layoutClass: "md:col-span-4",
    },
    {
      id: "table-service",
      assetKey: "galleryDining" as const,
      title: "Linen Dining & Buffet Corridor",
      hall: "Grand Marquee",
      detail: "Dual-side service layout minimizing dinner queue bottlenecks",
      layoutClass: "md:col-span-8",
    },
    {
      id: "bridal-suite",
      assetKey: "gallerySuite" as const,
      title: "Private Bridal Waiting Suite",
      hall: "Grand Marquee",
      detail: "Dedicated dressing room, seating lounge, and direct stage corridor",
      layoutClass: "md:col-span-6",
    },
    {
      id: "stage-elevation",
      assetKey: "galleryStage" as const,
      title: "Architectural Floral Stage",
      hall: "Crystal AC Banquet",
      detail: "Basic, Signature, and Bespoke carpentry elevations",
      layoutClass: "md:col-span-6",
    },
  ],
} as const;

export function getHallById(id: string | null | undefined): HallConfig {
  return (
    venueConfig.halls.find((h) => h.id === id) ??
    venueConfig.halls.find((h) => h.id === venueConfig.defaults.hallId) ??
    venueConfig.halls[0]
  );
}

export function getMenuTierById(id: string | null | undefined): MenuTierConfig {
  return (
    venueConfig.menuTiers.find((m) => m.id === id) ??
    venueConfig.menuTiers.find((m) => m.id === venueConfig.defaults.menuTierId) ??
    venueConfig.menuTiers[0]
  );
}

export function getStageTierById(id: string | null | undefined): StageTierConfig {
  return (
    venueConfig.pricingAddons.stageTiers.find((s) => s.id === id) ??
    venueConfig.pricingAddons.stageTiers.find((s) => s.id === venueConfig.defaults.stageTierId) ??
    venueConfig.pricingAddons.stageTiers[0]
  );
}

export function getEventTypeById(id: string | null | undefined) {
  return (
    venueConfig.eventTypes.find((e) => e.id === id) ??
    venueConfig.eventTypes.find((e) => e.id === venueConfig.defaults.eventType) ??
    venueConfig.eventTypes[0]
  );
}
