"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { venueAssets } from "@/config/assets";
import { venueConfig } from "@/config/venueConfig";
import { Reveal } from "./Reveal";
import { VenueMediaFrame } from "./VenueMediaFrame";

export function GalleryMosaic() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = venueConfig.galleryCaptions;

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((curr) => (curr === null ? 0 : (curr + 1) % items.length));
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((curr) => (curr === null ? 0 : (curr - 1 + items.length) % items.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;
  const activeAsset = activeItem ? venueAssets[activeItem.assetKey] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 border-b border-[#2A2722] bg-[#111013]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <h2
              id="gallery-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-[#F5F1E8]"
            >
              Spaces prepared for evening photography
            </h2>
            <p className="text-sm text-[#A7A093] max-w-[42ch] leading-relaxed">
              Evening photography across our main arrival portico, climate-controlled halls, courtyard canopy, dining floor, and private bridal suite.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {items.map((item, idx) => {
            const asset = venueAssets[item.assetKey];
            return (
              <Reveal
                key={item.id}
                delayMs={(idx % 3) * 50}
                className={item.layoutClass}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Inspect ${item.title} — ${item.hall}`}
                  className="group relative block w-full overflow-hidden border border-[#2A2722] bg-[#161518] text-left transition-colors hover:border-[#D4AF37]/60 cursor-pointer"
                >
                  <VenueMediaFrame asset={asset} interactiveZoom />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center border border-[#2A2722] bg-[#0D0D0D]/80 text-[#F5F1E8] opacity-85 transition-opacity group-hover:opacity-100 group-hover:border-[#D4AF37]/70"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex items-baseline justify-between gap-3 border-t border-[#2A2722] bg-[#161518] px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-[#F5F1E8]">{item.title}</p>
                      <p className="text-xs text-[#A7A093] mt-0.5">{item.detail}</p>
                    </div>
                    <span className="shrink-0 text-[11px] uppercase tracking-[0.06em] text-[#D4AF37]">
                      {item.hall}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeAsset && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/95 p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl border border-[#2A2722] bg-[#161518]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#2A2722] px-4 py-3 sm:px-6">
              <div>
                <p className="font-serif text-lg sm:text-xl text-[#F5F1E8]">
                  {activeItem.title}
                </p>
                <p className="text-xs text-[#A7A093]">
                  {activeItem.hall} · {activeItem.detail}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2722] text-[#F5F1E8] transition-colors hover:border-[#D4AF37] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="mx-auto max-w-3xl border border-[#2A2722]">
                <VenueMediaFrame asset={{ ...activeAsset, aspect: "16/9" }} />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#2A2722] px-4 py-3 sm:px-6">
              <span className="tabular-nums text-xs text-[#A7A093]">
                {selectedIndex + 1} / {items.length} · {activeItem.hall}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2722] text-[#F5F1E8] transition-colors hover:border-[#D4AF37] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2722] text-[#F5F1E8] transition-colors hover:border-[#D4AF37] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
