"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, ChevronDown, Users } from "lucide-react";
import { venueAssets } from "@/config/assets";
import { venueConfig } from "@/config/venueConfig";
import { VenueMediaFrame } from "./VenueMediaFrame";

const guestOptions = [150, 250, 350, 500, 650, 800, 1000, 1200];

export function HeroSection() {
  const router = useRouter();
  const [eventType, setEventType] = useState<string>(venueConfig.defaults.eventType);
  const [date, setDate] = useState<string>("");
  const [guests, setGuests] = useState<string>(String(venueConfig.defaults.guestCount));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("type", eventType);
    if (date) params.set("date", date);
    params.set("guests", guests);
    router.push(`/book?${params.toString()}`);
  };

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[100svh] lg:min-h-[780px] lg:max-h-[920px] w-full flex-col justify-end overflow-hidden border-b border-[#2A2722] bg-[#0D0D0D] pt-24 pb-24 sm:pb-24 md:pb-16 lg:pb-20"
    >
      {/* Ambient architectural facade layer — never blocks foreground readability */}
      <div className="pointer-events-none absolute inset-0">
        <VenueMediaFrame
          asset={venueAssets.heroBackdrop}
          ambientOnly
          priority
          className="h-full w-full opacity-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,13,13,0.72) 0%, rgba(13,13,13,0.50) 38%, rgba(13,13,13,0.86) 72%, rgba(13,13,13,0.99) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden bg-[#0D0D0D]/42"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(13,13,13,0.72) 0%, rgba(13,13,13,0.34) 52%, rgba(13,13,13,0.16) 100%)",
          }}
        />
      </div>

      {/* Subtle architectural top frame rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 sm:top-28 inset-x-0 mx-auto hidden max-w-7xl px-6 lg:px-8 sm:flex items-center justify-between text-[11px] tracking-[0.06em] text-[#A7A093]/85"
      >
        <span>{venueConfig.location.fullAddress}</span>
        <span className="tabular-nums">
          {venueConfig.defaults.minGuests.toLocaleString("en-PK")} –{" "}
          {venueConfig.defaults.maxGuests.toLocaleString("en-PK")} Guests · {venueConfig.halls.length} Distinct Halls
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <h1 className="font-serif text-[2.15rem] leading-[1.08] tracking-[-0.025em] text-[#F5F1E8] text-balance sm:text-5xl md:text-[3.4rem] lg:text-[3.95rem]">
            {venueConfig.brand.heroHeadline}
          </h1>
          <p className="mt-4 sm:mt-5 max-w-[60ch] text-[15px] leading-relaxed text-[#CFC8BB] sm:text-[1.0625rem]">
            {venueConfig.brand.heroLead}
          </p>
        </div>

        {/* Immediate Above-the-Fold Quick Booking Bar */}
        <form
          onSubmit={handleSubmit}
          aria-label="Quick availability and quote estimator"
          className="mt-8 sm:mt-10 border border-[#2A2722] bg-[#161518]/94 backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#2A2722]">
            {/* Event Type */}
            <label className="md:col-span-3 flex flex-col justify-center px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer">
              <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#A7A093]">
                Event Type
              </span>
              <div className="relative mt-1 flex items-center">
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="desktop-compact w-full appearance-none bg-transparent pr-7 text-[#F5F1E8] font-medium focus:outline-none cursor-pointer"
                >
                  {venueConfig.eventTypes.map((ev) => (
                    <option key={ev.id} value={ev.id} className="bg-[#161518] text-[#F5F1E8]">
                      {ev.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 h-4 w-4 text-[#D4AF37]"
                  aria-hidden="true"
                />
              </div>
            </label>

            {/* Preferred Date */}
            <label className="md:col-span-3 flex flex-col justify-center px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer">
              <span className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#A7A093]">
                <Calendar className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                <span>Preferred Date</span>
              </span>
              <input
                type="date"
                min="2026-01-01"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-label="Preferred event date"
                className="desktop-compact mt-1 w-full bg-transparent text-[#F5F1E8] font-medium tabular-nums focus:outline-none"
              />
            </label>

            {/* Guests */}
            <label className="md:col-span-3 flex flex-col justify-center px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer">
              <span className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#A7A093]">
                <Users className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                <span>Guest Count</span>
              </span>
              <div className="relative mt-1 flex items-center">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="desktop-compact w-full appearance-none bg-transparent pr-7 text-[#F5F1E8] font-medium tabular-nums focus:outline-none cursor-pointer"
                >
                  {guestOptions.map((count) => (
                    <option key={count} value={count} className="bg-[#161518] text-[#F5F1E8]">
                      {count.toLocaleString("en-PK")} guests
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 h-4 w-4 text-[#D4AF37]"
                  aria-hidden="true"
                />
              </div>
            </label>

            {/* Primary Submit */}
            <div className="md:col-span-3 flex">
              <button
                type="submit"
                className="btn-gold flex min-h-[56px] w-full items-center justify-center px-6 text-sm font-semibold tracking-[-0.01em] cursor-pointer"
              >
                Check Dates &amp; Quote
              </button>
            </div>
          </div>
        </form>

        {/* Quiet Trust Micro-Line */}
        <p className="mt-4 text-xs sm:text-[13px] text-[#A7A093] leading-relaxed">
          No booking fee to request a quote · Shareable family PDF/WhatsApp estimate · Instant site-visit slot
        </p>
      </div>
    </section>
  );
}
