"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { venueAssets } from "@/config/assets";
import { venueConfig, type HallId } from "@/config/venueConfig";
import { Reveal } from "./Reveal";
import { VenueMediaFrame } from "./VenueMediaFrame";

export function HallsShowcase() {
  const [activeHallId, setActiveHallId] = useState<HallId>(venueConfig.halls[0].id);
  const activeIndex = venueConfig.halls.findIndex((h) => h.id === activeHallId);
  const activeHall = venueConfig.halls[activeIndex] ?? venueConfig.halls[0];
  const asset = venueAssets[activeHall.assetKey];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const total = venueConfig.halls.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveHallId(venueConfig.halls[(idx + 1) % total].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveHallId(venueConfig.halls[(idx - 1 + total) % total].id);
    }
  };

  return (
    <section
      id="halls"
      aria-labelledby="halls-heading"
      className="scroll-mt-20 border-b border-[#2A2722] bg-[#111013]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2
                id="halls-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-[#F5F1E8]"
              >
                Three spaces built for different scales
              </h2>
            </div>
            <p className="text-sm text-[#A7A093] max-w-[44ch] leading-relaxed">
              Match your expected headcount to the room so acoustics, air-conditioning, and buffet lines stay uncrowded.
            </p>
          </div>
        </Reveal>

        {/* Interactive Tab Bar with Animated Transform Indicator */}
        <div className="relative border-b border-[#2A2722] overflow-x-auto">
          <div
            role="tablist"
            aria-label="Venue halls"
            className="relative flex min-w-max sm:min-w-0 sm:grid sm:grid-cols-3"
          >
            {venueConfig.halls.map((hall, idx) => {
              const selected = hall.id === activeHall.id;
              return (
                <button
                  key={hall.id}
                  id={`tab-${hall.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${hall.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveHallId(hall.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`flex min-h-[56px] flex-col items-start justify-center border-b-2 sm:border-b-0 px-5 py-3 text-left transition-colors cursor-pointer sm:px-6 ${
                    selected
                      ? "border-[#D4AF37] text-[#F5F1E8]"
                      : "border-transparent text-[#A7A093] hover:text-[#F5F1E8]"
                  }`}
                >
                  <span className="font-serif text-lg sm:text-xl whitespace-nowrap">
                    {hall.name}
                  </span>
                  <span className="tabular-nums text-xs text-[#A7A093] mt-0.5">
                    {hall.maxGuests.toLocaleString("en-PK")} guests max · {hall.setting}
                  </span>
                </button>
              );
            })}
            {/* Sliding active hairline indicator (desktop 3-column grid) */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute bottom-0 left-0 h-[2px] w-1/3 bg-[#D4AF37] transition-transform duration-300 ease-out"
              style={{ transform: `translate3d(${activeIndex * 100}%, 0, 0)` }}
            />
          </div>
        </div>

        {/* Active Hall Panel */}
        <div
          key={activeHall.id}
          id={`panel-${activeHall.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeHall.id}`}
          className="panel-fade mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Architectural Media Frame */}
          <div className="lg:col-span-7 border border-[#2A2722]">
            <VenueMediaFrame asset={asset} />
          </div>

          {/* Specifications & Estimate Action */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {activeHall.bestFor.map((eventId) => {
                  const ev = venueConfig.eventTypes.find((t) => t.id === eventId);
                  return (
                    <span
                      key={eventId}
                      className="border border-[#2A2722] bg-[#161518] px-2.5 py-1 text-xs font-medium text-[#A7A093]"
                    >
                      {ev?.label ?? eventId}
                    </span>
                  );
                })}
                <span className="text-xs text-[#D4AF37] tabular-nums ml-auto">
                  {activeHall.recommendedRange}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F1E8] tracking-[-0.015em]">
                {activeHall.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A7A093]">
                {activeHall.summary}
              </p>

              {/* Specs Grid */}
              <dl className="mt-6 grid grid-cols-2 border border-[#2A2722] bg-[#161518] divide-x divide-y divide-[#2A2722]">
                {activeHall.specs.map((spec) => (
                  <div key={spec.label} className="p-4">
                    <dt className="text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#F5F1E8] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Feature Checklist */}
              <ul className="mt-6 space-y-2.5">
                {activeHall.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F1E8]/90">
                    <Check className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/book?hall=${activeHall.id}`}
                prefetch={false}
                className="btn-gold inline-flex min-h-[48px] flex-1 items-center justify-center px-6 text-sm font-semibold"
              >
                Estimate This Hall
              </Link>
              <Link
                href={`/book?hall=${activeHall.id}&guests=${Math.min(activeHall.maxGuests, 350)}`}
                prefetch={false}
                className="btn-hairline inline-flex min-h-[48px] items-center justify-center px-5 text-sm font-medium"
              >
                Check Dates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
