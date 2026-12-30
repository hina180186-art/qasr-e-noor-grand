import Link from "next/link";
import { AlertCircle, Check, Clock, ShieldCheck } from "lucide-react";
import { venueConfig } from "@/config/venueConfig";
import { formatNumber } from "@/lib/quote";
import { Reveal } from "./Reveal";

export function PackagesSection() {
  const oneDishTiers = venueConfig.menuTiers.filter((t) => t.setupGroup === "one-dish");
  const galaTiers = venueConfig.menuTiers.filter(
    (t) => t.setupGroup === "courtyard-and-corporate"
  );

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="scroll-mt-20 border-b border-[#2A2722] bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2
                id="packages-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-[#F5F1E8]"
              >
                Transparent 2026 menu benchmarks
              </h2>
            </div>
            <p className="text-sm text-[#A7A093] max-w-[46ch] leading-relaxed">
              Indicative Gujranwala per-head rates before generator backup, stage decor, and FBR Section 236CB advance tax. Calculate your exact family total online.
            </p>
          </div>
        </Reveal>

        {/* Barat & Walima Punjab One-Dish Compliant Group */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8]">
            Barat &amp; Walima — Punjab One-Dish Compliant Setups
          </h3>
          <span className="text-xs text-[#A7A093]">
            Per guest indicative PKR · Menu only
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {oneDishTiers.map((tier, idx) => {
            const isRecommended = Boolean(tier.recommended);
            return (
              <Reveal
                key={tier.id}
                delayMs={idx * 60}
                className="flex"
              >
                <article
                  className={`relative flex w-full flex-col justify-between p-6 sm:p-7 transition-colors ${
                    isRecommended
                      ? "border border-[#D4AF37]/75 bg-[#1B1815]"
                      : "border border-[#2A2722] bg-[#161518]"
                  }`}
                >
                  {isRecommended && (
                    <span className="absolute -top-3 left-6 bg-[#D4AF37] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0D0D0D]">
                      Most chosen
                    </span>
                  )}

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-serif text-2xl text-[#F5F1E8] tracking-[-0.01em]">
                          {tier.name}
                        </h4>
                        <p className="text-xs text-[#A7A093] mt-1">{tier.subtitle}</p>
                      </div>
                      <span className="shrink-0 border border-[#2B382D] bg-[#141A15] px-2 py-0.5 text-[10px] font-medium text-[#9BB59E]">
                        One-Dish
                      </span>
                    </div>

                    <div className="mt-6 border-y border-[#2A2722] py-5">
                      <p className="tabular-nums flex items-baseline gap-2">
                        <span className="font-serif text-4xl tracking-[-0.02em] text-[#F5F1E8]">
                          {formatNumber(tier.pricePerHead)}
                        </span>
                        <span className="text-xs uppercase tracking-[0.08em] text-[#A7A093]">
                          PKR / head
                        </span>
                      </p>
                      <p className="mt-1.5 text-xs text-[#A7A093] tabular-nums">
                        Example 350 guests food subtotal: {formatNumber(tier.pricePerHead * 350)} PKR
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {tier.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#F5F1E8]/90 leading-snug"
                        >
                          <Check
                            className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#2A2722]/70">
                    <p className="text-xs text-[#A7A093] leading-relaxed mb-4">
                      {tier.note}
                    </p>
                    <Link
                      href={`/book?menu=${tier.id}`}
                      prefetch={false}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center px-5 text-sm font-semibold ${
                        isRecommended ? "btn-gold" : "btn-hairline"
                      }`}
                    >
                      Calculate With Extras &amp; Tax
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Premium Corporate & Mehndi Courtyard Row */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {galaTiers.map((tier) => (
            <div
              key={tier.id}
              className="lg:col-span-7 border border-[#2A2722] bg-[#161518] p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h4 className="font-serif text-2xl text-[#F5F1E8]">{tier.name}</h4>
                    <span className="border border-[#3E3930] px-2 py-0.5 text-[10px] font-medium text-[#D4AF37]">
                      {tier.complianceLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#A7A093] mt-1">{tier.subtitle}</p>
                </div>
                <p className="tabular-nums sm:text-right shrink-0">
                  <span className="font-serif text-3xl text-[#F5F1E8]">
                    {formatNumber(tier.pricePerHead)}
                  </span>
                  <span className="block text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
                    PKR / head
                  </span>
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {tier.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#F5F1E8]/85">
                    <Check className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2A2722] pt-5">
                <p className="text-xs text-[#A7A093] max-w-[44ch] leading-relaxed">
                  {tier.note}
                </p>
                <Link
                  href={`/book?menu=${tier.id}&type=corporate`}
                  prefetch={false}
                  className="btn-hairline inline-flex min-h-[44px] shrink-0 items-center justify-center px-5 text-sm font-medium"
                >
                  Estimate Gala
                </Link>
              </div>
            </div>
          ))}

          {/* Mehndi Courtyard Arrangement Strip */}
          <div className="lg:col-span-5 border border-[#2A2722] bg-[#141316] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <h4 className="font-serif text-2xl text-[#F5F1E8]">
                Mehndi Courtyard Pairing
              </h4>
              <p className="mt-2 text-sm text-[#A7A093] leading-relaxed">
                Outdoor Mehndi and Dholki nights in the Mehndi Lawn (100–300 guests) pair any compliant menu tier above with fairy-light canopy rigging, stage lounge seating, and metered backup power.
              </p>
              <dl className="mt-5 space-y-2.5 text-sm border-t border-[#2A2722] pt-4">
                {venueConfig.pricingAddons.stageTiers.map((st) => (
                  <div key={st.id} className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#A7A093]">{st.name} Stage &amp; Floral</dt>
                    <dd className="tabular-nums font-medium text-[#F5F1E8]">
                      {formatNumber(st.price)} PKR
                    </dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-3 border-t border-[#2A2722]/70 pt-2.5">
                  <dt className="text-[#A7A093]">Standby Generator (0–6 hrs)</dt>
                  <dd className="tabular-nums font-medium text-[#F5F1E8]">
                    {formatNumber(venueConfig.pricingAddons.generator.ratePerHour)} PKR / hr
                  </dd>
                </div>
              </dl>
            </div>
            <Link
              href="/book?type=mehndi&hall=mehndi-lawn&guests=250"
              prefetch={false}
              className="btn-hairline inline-flex min-h-[44px] w-full items-center justify-center px-5 text-sm font-medium"
            >
              Build Mehndi Estimate
            </Link>
          </div>
        </div>

        {/* Statutory Compliance Panel (Punjab Marriage Functions Act 2016) */}
        <div
          id="compliance"
          className="scroll-mt-24 mt-14 border border-[#2A2722] bg-[#161518]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#2A2722]">
            {/* One-Dish Definition */}
            <div className="lg:col-span-5 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-3">
                <ShieldCheck className="h-5 w-5 text-[#9BB59E] shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-xl sm:text-2xl text-[#F5F1E8]">
                  {venueConfig.compliance.actName}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#A7A093]">
                {venueConfig.compliance.summary}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#D4AF37]">
                Permitted One-Dish Definition
              </p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#F5F1E8]/90">
                {venueConfig.compliance.oneDishItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#9BB59E] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 10:00 PM Curfew Timeline */}
            <div className="lg:col-span-4 p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8]">
                  Evening 10:00 PM Slot Schedule
                </h4>
              </div>
              <ol className="divide-y divide-[#2A2722]">
                {venueConfig.compliance.schedule.map((slot) => (
                  <li key={slot.time} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="tabular-nums text-sm font-semibold text-[#D4AF37] shrink-0">
                      {slot.time}
                    </span>
                    <span className="text-sm text-[#F5F1E8]/90 text-right">
                      {slot.event}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Statutory Restrictions & Tax Helper Note */}
            <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8]">
                    Mandatory Restrictions
                  </h4>
                </div>
                <ul className="space-y-2.5 text-sm text-[#A7A093] leading-snug">
                  {venueConfig.compliance.restrictions.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#D4AF37]" aria-hidden="true" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#2A2722] pt-4 text-xs leading-relaxed text-[#A7A093]">
                <strong className="text-[#F5F1E8]">FBR Tax Note:</strong>{" "}
                {venueConfig.tax.section236CB.helperNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
