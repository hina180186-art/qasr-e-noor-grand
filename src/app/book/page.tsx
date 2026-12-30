import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/BookingWizard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { venueConfig } from "@/config/venueConfig";

export const metadata: Metadata = {
  alternates: {
    canonical: "/book/",
  },
  title: "Event Quote & Date-Hold Wizard",
  description: `Build an instant indicative PKR estimate for ${venueConfig.brand.name} including guest count, menu tier, standby generator backup, stage decor, and Section 236CB tax.`,
};

function WizardFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <div className="border border-[#2A2722] bg-[#161518] p-8">
        <p className="font-serif text-2xl text-[#F5F1E8]">Loading quote wizard…</p>
        <p className="mt-2 text-sm text-[#A7A093]">
          Preparing {venueConfig.brand.name} indicative 2026 benchmarks.
        </p>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F1E8]">
      <Navbar onBookingPage />
      <Suspense fallback={<WizardFallback />}>
        <BookingWizard />
      </Suspense>
      <Footer />
    </div>
  );
}
