import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { GalleryMosaic } from "@/components/GalleryMosaic";
import { HallsShowcase } from "@/components/HallsShowcase";
import { HeroSection } from "@/components/HeroSection";
import { MobileConversionBar } from "@/components/MobileConversionBar";
import { Navbar } from "@/components/Navbar";
import { PackagesSection } from "@/components/PackagesSection";
import { ProcessStrip } from "@/components/ProcessStrip";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F1E8]">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ProcessStrip />
        <HallsShowcase />
        <PackagesSection />
        <GalleryMosaic />
        <FaqAccordion />
        <CtaBand />
      </main>
      <Footer />
      <MobileConversionBar />
    </div>
  );
}
