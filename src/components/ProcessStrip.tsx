import { CalendarCheck, Car, Zap } from "lucide-react";
import { venueConfig } from "@/config/venueConfig";
import { Reveal } from "./Reveal";

const reliabilityIcons = [Car, Zap, CalendarCheck];

export function ProcessStrip() {
  return (
    <section
      aria-label="Booking process and venue readiness"
      className="border-b border-[#2A2722] bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#2A2722]">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-[#F5F1E8]">
                From online estimate to confirmed date
              </h2>
            </div>
            <p className="text-sm text-[#A7A093] max-w-[46ch] leading-relaxed">
              {venueConfig.brand.seasonGuidance}
            </p>
          </div>
        </Reveal>

        {/* Genuine 4-step chronological booking sequence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#2A2722] divide-y sm:divide-y-0 sm:gap-px bg-[#2A2722]/60">
          {venueConfig.bookingProcess.map((step, idx) => (
            <Reveal
              key={step.number}
              delayMs={idx * 55}
              className="bg-[#0D0D0D] py-7 sm:p-6 lg:p-7 flex flex-col gap-3"
            >
              <span className="tabular-nums text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
                {step.number}
              </span>
              <h3 className="font-serif text-xl text-[#F5F1E8] tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#A7A093]">
                {step.detail}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Operational Reliability Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2A2722] pt-8">
          {venueConfig.reliabilityHighlights.map((item, idx) => {
            const Icon = reliabilityIcons[idx] ?? CalendarCheck;
            return (
              <div
                key={item.label}
                className={`flex items-start gap-3.5 py-4 md:py-2 ${
                  idx === 0 ? "md:pr-6" : idx === 1 ? "md:px-6" : "md:pl-6"
                }`}
              >
                <Icon className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F1E8]">{item.label}</p>
                  <p className="text-sm text-[#A7A093] mt-0.5">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
