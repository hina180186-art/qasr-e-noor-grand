"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from "lucide-react";
import {
  getEventTypeById,
  getHallById,
  getMenuTierById,
  getStageTierById,
  venueConfig,
  type EventTypeId,
  type HallId,
  type MenuTierId,
  type StageTierId,
} from "@/config/venueConfig";
import {
  calculateQuoteBreakdown,
  formatDisplayDate,
  formatNumber,
  formatPKR,
  formatTaxBaseLabel,
  generateInquiryId,
  isPeakSeasonDate,
  isValidPakistaniPhone,
} from "@/lib/quote";
import { type QuoteSummaryData } from "@/lib/whatsapp";
import { DateInquiryCalendar } from "./DateInquiryCalendar";
import { MobileConversionBar } from "./MobileConversionBar";
import { QuoteReceiptCard, type WebhookSyncStatus } from "./QuoteReceiptCard";

const STEPS = [
  { num: 1, label: "Event & Hall" },
  { num: 2, label: "Date & Guests" },
  { num: 3, label: "Menu & Tax" },
  { num: 4, label: "Contact & Quote" },
];

export function BookingWizard() {
  const searchParams = useSearchParams();

  // One-time hydration from URL query params (?type=&date=&guests=&hall=&menu=)
  const [step, setStep] = useState<number>(1);
  const [eventType, setEventType] = useState<EventTypeId>(() =>
    getEventTypeById(searchParams.get("type")).id
  );
  const [hallId, setHallId] = useState<HallId>(() =>
    getHallById(searchParams.get("hall")).id
  );
  const [preferredDate, setPreferredDate] = useState<string>(() => {
    const raw = searchParams.get("date") ?? "";
    return /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : "";
  });
  const [guestCount, setGuestCount] = useState<number>(() => {
    const raw = Number(searchParams.get("guests"));
    if (!Number.isFinite(raw) || raw <= 0) return venueConfig.defaults.guestCount;
    return Math.min(
      venueConfig.defaults.maxGuests,
      Math.max(venueConfig.defaults.minGuests, Math.round(raw))
    );
  });
  const [menuTierId, setMenuTierId] = useState<MenuTierId>(() =>
    getMenuTierById(searchParams.get("menu")).id
  );
  const [generatorHours, setGeneratorHours] = useState<number>(
    venueConfig.defaults.generatorHours
  );
  const [stageTierId, setStageTierId] = useState<StageTierId>(
    venueConfig.defaults.stageTierId
  );
  const [isFiler, setIsFiler] = useState<boolean>(venueConfig.defaults.isFiler);
  const [extraDishRequested, setExtraDishRequested] = useState<boolean>(false);

  // Step 4 contact details
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [area, setArea] = useState<string>("Model Town");
  const [customArea, setCustomArea] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; email?: string }>({});

  // Submission & mobile drawer state
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedQuote, setSubmittedQuote] = useState<QuoteSummaryData | null>(null);
  const [syncStatus, setSyncStatus] = useState<WebhookSyncStatus>("idle");
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState<boolean>(false);

  const selectedEvent = getEventTypeById(eventType);
  const selectedHall = getHallById(hallId);
  const selectedMenu = getMenuTierById(menuTierId);
  const selectedStage = getStageTierById(stageTierId);

  const largestHall = useMemo(
    () =>
      [...venueConfig.halls].sort((a, b) => b.maxGuests - a.maxGuests)[0] ??
      venueConfig.halls[0],
    []
  );
  const exceedsCapacity = guestCount > selectedHall.maxGuests;

  const breakdown = useMemo(
    () =>
      calculateQuoteBreakdown({
        guestCount,
        menuPricePerHead: selectedMenu.pricePerHead,
        generatorHours,
        generatorRatePerHour: venueConfig.pricingAddons.generator.ratePerHour,
        stagePrice: selectedStage.price,
        isFiler,
      }),
    [guestCount, selectedMenu.pricePerHead, generatorHours, selectedStage.price, isFiler]
  );

  const guestSliderPct =
    ((guestCount - venueConfig.defaults.minGuests) /
      (venueConfig.defaults.maxGuests - venueConfig.defaults.minGuests)) *
    100;
  const genCfg = venueConfig.pricingAddons.generator;
  const genSliderPct = ((generatorHours - genCfg.minHours) / (genCfg.maxHours - genCfg.minHours)) * 100;

  const scrollWizardTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToStep = (next: number) => {
    const clamped = Math.min(4, Math.max(1, next));
    setStep(clamped);
    scrollWizardTop();
  };

  const validateContact = () => {
    const nextErrors: { fullName?: string; phone?: string; email?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter a family contact name.";
    }
    if (!isValidPakistaniPhone(phone)) {
      nextErrors.phone = "Enter a valid Pakistani mobile/landline (e.g. 0300-1234567).";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address or leave this field blank.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) return;

    setSubmitting(true);
    const inquiryId = generateInquiryId();
    const resolvedArea = area === "Other" ? customArea.trim() || "Other (Gujranwala)" : area;

    const quoteData: QuoteSummaryData = {
      inquiryId,
      eventTypeLabel: selectedEvent.label,
      hallName: selectedHall.name,
      preferredDate,
      guestCount,
      menuTierName: selectedMenu.name,
      menuSubtitle: selectedMenu.subtitle,
      stageTierName: selectedStage.name,
      generatorHours,
      extraDishRequested,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      area: resolvedArea,
      notes: notes.trim() || undefined,
      breakdown,
    };

    const webhookUrl = venueConfig.webhook.url.trim();
    let resultStatus: WebhookSyncStatus = "demo_local";

    if (webhookUrl) {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        resultStatus = "offline";
      } else {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 6000);
        try {
          const payload = {
            inquiryId,
            createdAt: new Date().toISOString(),
            venue: venueConfig.brand.name,
            eventType: selectedEvent.label,
            hall: selectedHall.name,
            preferredDate: preferredDate || "Flexible",
            guestCount,
            menuTier: selectedMenu.name,
            menuRatePerHead: selectedMenu.pricePerHead,
            generatorHours,
            generatorRatePerHour: genCfg.ratePerHour,
            stageTier: selectedStage.name,
            stagePrice: selectedStage.price,
            taxBaseMode: breakdown.taxBaseMode,
            filerStatus: breakdown.isFiler ? "Filer" : "Non-Filer",
            taxRate: breakdown.taxRate,
            taxAmount: breakdown.taxAmount,
            preTaxTotal: breakdown.preTaxTotal,
            grandTotal: breakdown.grandTotal,
            extraDishRequested,
            fullName: quoteData.fullName,
            phone: quoteData.phone,
            email: quoteData.email ?? "",
            area: resolvedArea,
            notes: quoteData.notes ?? "",
          };

          // Content-Type: text/plain avoids CORS preflight errors with Google Apps Script webhooks
          const res = await fetch(webhookUrl, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain;charset=utf-8",
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
          });
          resultStatus = res.ok ? "synced" : "timeout";
        } catch {
          resultStatus = controller.signal.aborted ? "timeout" : "offline";
        } finally {
          window.clearTimeout(timer);
        }
      }
    }

    setSyncStatus(resultStatus);
    setSubmittedQuote(quoteData);
    setSubmitting(false);
    scrollWizardTop();
  };

  const handleReset = () => {
    setSubmittedQuote(null);
    setStep(1);
    setEventType(venueConfig.defaults.eventType);
    setHallId(venueConfig.defaults.hallId);
    setPreferredDate("");
    setGuestCount(venueConfig.defaults.guestCount);
    setMenuTierId(venueConfig.defaults.menuTierId);
    setGeneratorHours(venueConfig.defaults.generatorHours);
    setStageTierId(venueConfig.defaults.stageTierId);
    setIsFiler(venueConfig.defaults.isFiler);
    setExtraDishRequested(false);
    setFullName("");
    setPhone("");
    setEmail("");
    setArea("Model Town");
    setCustomArea("");
    setNotes("");
    setErrors({});
    setSyncStatus("idle");
    scrollWizardTop();
  };

  const capacityBanner = exceedsCapacity ? (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#D4AF37]/60 bg-[#1F1B14] px-4 py-3.5 text-sm"
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[#F5F1E8] leading-snug">
          <span className="tabular-nums font-semibold">
            {guestCount.toLocaleString("en-PK")} guests
          </span>{" "}
          exceeds {selectedHall.name}&apos;s capacity ({selectedHall.maxGuests.toLocaleString("en-PK")} max). You can continue estimating or switch to {largestHall.name}.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setHallId(largestHall.id)}
        className="btn-gold inline-flex min-h-[40px] shrink-0 items-center justify-center px-4 text-xs font-semibold cursor-pointer"
      >
        Switch to {largestHall.name}
      </button>
    </div>
  ) : null;

  return (
    <>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-36 lg:pb-24">
        {/* Top Header */}
        <div className="no-print mb-8 border-b border-[#2A2722] pb-6">
          <h1 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-[#F5F1E8]">
            {submittedQuote ? "Family Estimate & Date-Hold Summary" : "Event Estimate & Date-Hold Wizard"}
          </h1>
          <p className="mt-2 text-sm text-[#A7A093] max-w-[60ch]">
            Indicative 2026 {venueConfig.brand.city} benchmarks including standby generator, stage decor, and FBR Section 236CB advance income tax. No payment is required to check dates.
          </p>

          {/* 4-Step Progress Bar */}
          {!submittedQuote && (
            <nav aria-label="Booking wizard progress" className="mt-6">
              <ol className="grid grid-cols-4 gap-2 sm:gap-3">
                {STEPS.map((s) => {
                  const isActive = step === s.num;
                  const isDone = step > s.num;
                  return (
                    <li key={s.num}>
                      <button
                        type="button"
                        onClick={() => goToStep(s.num)}
                        aria-current={isActive ? "step" : undefined}
                        className="group flex w-full flex-col gap-2 text-left cursor-pointer min-h-[44px]"
                      >
                        <span
                          className={`block h-[3px] w-full transition-colors ${
                            isActive || isDone ? "bg-[#D4AF37]" : "bg-[#2A2722]"
                          }`}
                        />
                        <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium">
                          <span
                            className={`tabular-nums ${
                              isActive
                                ? "text-[#D4AF37]"
                                : isDone
                                  ? "text-[#F5F1E8]"
                                  : "text-[#A7A093]"
                            }`}
                          >
                            0{s.num}
                          </span>
                          <span
                            className={`hidden sm:inline truncate ${
                              isActive
                                ? "text-[#F5F1E8]"
                                : isDone
                                  ? "text-[#F5F1E8]/85"
                                  : "text-[#A7A093]"
                            }`}
                          >
                            {s.label}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>

        {/* Receipt View OR Active 4-Step Form + Sticky Summary */}
        {submittedQuote ? (
          <QuoteReceiptCard
            quote={submittedQuote}
            syncStatus={syncStatus}
            onEdit={() => setSubmittedQuote(null)}
            onReset={handleReset}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Wizard Main Column */}
            <div className="lg:col-span-8">
              {/* STEP 1: Event Type & Hall */}
              {step === 1 && (
                <section aria-labelledby="step-1-heading" className="panel-fade space-y-8">
                  <div>
                    <h2 id="step-1-heading" className="font-serif text-2xl text-[#F5F1E8]">
                      Select your event type
                    </h2>
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {venueConfig.eventTypes.map((ev) => {
                        const selected = ev.id === eventType;
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setEventType(ev.id)}
                            className={`flex min-h-[76px] flex-col items-start justify-center border p-4 text-left transition-colors cursor-pointer ${
                              selected
                                ? "border-[#D4AF37] bg-[#1B1815] text-[#F5F1E8]"
                                : "border-[#2A2722] bg-[#161518] text-[#F5F1E8] hover:border-[#403A31]"
                            }`}
                          >
                            <span className="font-serif text-lg">{ev.label}</span>
                            <span className="text-[11px] text-[#A7A093] mt-0.5 leading-snug">
                              {ev.note}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl text-[#F5F1E8]">
                      Choose a venue hall
                    </h2>
                    {capacityBanner && <div className="mt-4">{capacityBanner}</div>}
                    <div className="mt-4 space-y-3">
                      {venueConfig.halls.map((hall) => {
                        const selected = hall.id === hallId;
                        const overCap = guestCount > hall.maxGuests;
                        return (
                          <button
                            key={hall.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setHallId(hall.id)}
                            className={`flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 border p-5 text-left transition-colors cursor-pointer ${
                              selected
                                ? "border-[#D4AF37] bg-[#1B1815]"
                                : "border-[#2A2722] bg-[#161518] hover:border-[#403A31]"
                            }`}
                          >
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="font-serif text-xl text-[#F5F1E8]">
                                  {hall.name}
                                </span>
                                <span className="border border-[#2A2722] px-2 py-0.5 text-[11px] text-[#A7A093]">
                                  {hall.setting}
                                </span>
                                {overCap && (
                                  <span className="border border-[#D4AF37]/45 bg-[#1F1B14] px-2 py-0.5 text-[10px] font-medium text-[#D4AF37]">
                                    Under {guestCount.toLocaleString("en-PK")} guests
                                  </span>
                                )}
                              </div>
                              <p className="mt-1.5 text-sm text-[#A7A093] leading-relaxed">
                                {hall.summary}
                              </p>
                            </div>
                            <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1">
                              <span className="tabular-nums text-base font-semibold text-[#D4AF37]">
                                {hall.maxGuests.toLocaleString("en-PK")} max
                              </span>
                              <span className="tabular-nums text-xs text-[#A7A093]">
                                {hall.parkingCars} car parking
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="btn-gold inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 px-8 text-sm font-semibold cursor-pointer"
                    >
                      <span>Continue to Date &amp; Guests</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </section>
              )}

              {/* STEP 2: Date Inquiry Calendar & Guests */}
              {step === 2 && (
                <section aria-labelledby="step-2-heading" className="panel-fade space-y-8">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                      <h2 id="step-2-heading" className="font-serif text-2xl text-[#F5F1E8]">
                        Pick a preferred inquiry date
                      </h2>
                      <span className="text-xs text-[#D4AF37] tabular-nums">
                        {preferredDate ? formatDisplayDate(preferredDate) : "Flexible / Skip for now"}
                      </span>
                    </div>

                    <DateInquiryCalendar
                      selectedDate={preferredDate}
                      onSelectDate={setPreferredDate}
                    />

                    {preferredDate && isPeakSeasonDate(preferredDate) && (
                      <p className="mt-3 text-xs text-[#D4AF37]">
                        Selected date falls in peak Oct–Feb shaadi season. Submitting early lets our desk propose priority visit times.
                      </p>
                    )}
                  </div>

                  {/* Guest Count Slider + Presets */}
                  <div className="border border-[#2A2722] bg-[#161518] p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <label
                        htmlFor="guest-slider"
                        className="font-serif text-2xl text-[#F5F1E8]"
                      >
                        Estimated guest count
                      </label>
                      <span className="tabular-nums font-serif text-3xl text-[#D4AF37]">
                        {guestCount.toLocaleString("en-PK")}{" "}
                        <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#A7A093]">
                          guests
                        </span>
                      </span>
                    </div>

                    <div className="relative mt-5 flex items-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 h-[2px] bg-[#2A2722]"
                      >
                        <div
                          className="h-full bg-[#D4AF37]"
                          style={{ width: `${guestSliderPct}%` }}
                        />
                      </div>
                      <input
                        id="guest-slider"
                        type="range"
                        min={venueConfig.defaults.minGuests}
                        max={venueConfig.defaults.maxGuests}
                        step={10}
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="venue-slider relative z-10"
                        aria-label="Estimated guest count"
                      />
                    </div>

                    <div className="flex justify-between text-[11px] text-[#A7A093] tabular-nums -mt-1">
                      <span>{venueConfig.defaults.minGuests} guests</span>
                      <span>Selected hall max: {selectedHall.maxGuests.toLocaleString("en-PK")}</span>
                      <span>{venueConfig.defaults.maxGuests.toLocaleString("en-PK")} guests</span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {venueConfig.defaults.guestPresets.map((preset) => {
                        const active = guestCount === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setGuestCount(preset)}
                            className={`min-h-[40px] border px-4 text-sm tabular-nums transition-colors cursor-pointer ${
                              active
                                ? "border-[#D4AF37] bg-[#D4AF37] font-semibold text-[#0D0D0D]"
                                : "border-[#2A2722] bg-[#0D0D0D] text-[#F5F1E8] hover:border-[#D4AF37]/70"
                            }`}
                          >
                            {preset.toLocaleString("en-PK")}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {capacityBanner}

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="btn-hairline inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 px-6 text-sm font-medium cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(3)}
                      className="btn-gold inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 px-8 text-sm font-semibold cursor-pointer"
                    >
                      <span>Continue to Menu &amp; Tax</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </section>
              )}

              {/* STEP 3: Menu, Add-ons & Section 236CB Tax */}
              {step === 3 && (
                <section aria-labelledby="step-3-heading" className="panel-fade space-y-8">
                  {/* Menu Tiers */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <h2 id="step-3-heading" className="font-serif text-2xl text-[#F5F1E8]">
                        Choose menu tier
                      </h2>
                      <span className="inline-flex items-center gap-1.5 border border-[#2B382D] bg-[#141A15] px-2.5 py-1 text-[11px] font-medium text-[#9BB59E]">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Punjab One-Dish Compliant</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {venueConfig.menuTiers.map((tier) => {
                        const selected = tier.id === menuTierId;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setMenuTierId(tier.id)}
                            className={`relative flex flex-col justify-between border p-5 text-left transition-colors cursor-pointer ${
                              selected
                                ? "border-[#D4AF37] bg-[#1B1815]"
                                : "border-[#2A2722] bg-[#161518] hover:border-[#403A31]"
                            }`}
                          >
                            {tier.recommended && (
                              <span className="absolute -top-2.5 right-4 bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0D0D0D]">
                                Most chosen
                              </span>
                            )}
                            <div>
                              <p className="font-serif text-xl text-[#F5F1E8]">{tier.name}</p>
                              <p className="text-xs text-[#A7A093] mt-0.5">{tier.subtitle}</p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-[#2A2722] flex items-baseline justify-between gap-2">
                              <span className="tabular-nums text-lg font-semibold text-[#D4AF37]">
                                {formatNumber(tier.pricePerHead)} PKR / head
                              </span>
                              <span className="tabular-nums text-[11px] text-[#A7A093]">
                                {formatNumber(tier.pricePerHead * guestCount)} PKR
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Generator Backup Slider */}
                  <div className="border border-[#2A2722] bg-[#161518] p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <label htmlFor="gen-slider" className="font-serif text-xl text-[#F5F1E8]">
                        {genCfg.label}
                      </label>
                      <span className="tabular-nums text-lg font-semibold text-[#D4AF37]">
                        {generatorHours} hrs · {formatPKR(breakdown.generatorSubtotal)}
                      </span>
                    </div>

                    <div className="relative mt-4 flex items-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 h-[2px] bg-[#2A2722]"
                      >
                        <div
                          className="h-full bg-[#D4AF37]"
                          style={{ width: `${genSliderPct}%` }}
                        />
                      </div>
                      <input
                        id="gen-slider"
                        type="range"
                        min={genCfg.minHours}
                        max={genCfg.maxHours}
                        step={1}
                        value={generatorHours}
                        onChange={(e) => setGeneratorHours(Number(e.target.value))}
                        className="venue-slider relative z-10"
                        aria-label="Standby diesel generator backup hours"
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#A7A093] tabular-nums -mt-1">
                      <span>{genCfg.minHours} hrs</span>
                      <span>Rate: {formatPKR(genCfg.ratePerHour)} / hr</span>
                      <span>{genCfg.maxHours} hrs</span>
                    </div>
                    <p className="mt-3 text-xs text-[#A7A093]">{genCfg.benchmarkNote}</p>
                  </div>

                  {/* Stage & Floral Decor */}
                  <div>
                    <h3 className="font-serif text-xl text-[#F5F1E8] mb-3">
                      Stage &amp; Floral Decor
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {venueConfig.pricingAddons.stageTiers.map((st) => {
                        const selected = st.id === stageTierId;
                        return (
                          <label
                            key={st.id}
                            className={`flex flex-col justify-between border p-4 cursor-pointer transition-colors ${
                              selected
                                ? "border-[#D4AF37] bg-[#1B1815]"
                                : "border-[#2A2722] bg-[#161518] hover:border-[#403A31]"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-serif text-lg text-[#F5F1E8]">{st.name}</span>
                                <input
                                  type="radio"
                                  name="stage-tier"
                                  checked={selected}
                                  onChange={() => setStageTierId(st.id)}
                                  className="h-4 w-4 accent-[#D4AF37]"
                                />
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#A7A093]">
                                {st.description}
                              </p>
                            </div>
                            <p className="mt-4 tabular-nums text-sm font-semibold text-[#D4AF37]">
                              {formatPKR(st.price)}
                            </p>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 236CB Tax Toggle */}
                  <div className="border border-[#2A2722] bg-[#161518] p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-xl text-[#F5F1E8]">
                          {venueConfig.tax.section236CB.label}
                        </h3>
                        <p className="text-xs text-[#A7A093] mt-1">
                          Applied to:{" "}
                          <strong className="text-[#F5F1E8]">
                            {formatTaxBaseLabel(breakdown.taxBaseMode)}
                          </strong>{" "}
                          ({formatPKR(breakdown.taxBaseAmount)})
                        </p>
                      </div>

                      <div
                        role="group"
                        aria-label="Filer or Non-Filer tax status"
                        className="grid grid-cols-2 border border-[#2A2722] bg-[#0D0D0D] shrink-0"
                      >
                        <button
                          type="button"
                          aria-pressed={isFiler}
                          onClick={() => setIsFiler(true)}
                          className={`min-h-[44px] px-4 text-xs sm:text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            isFiler
                              ? "bg-[#D4AF37] text-[#0D0D0D]"
                              : "text-[#A7A093] hover:text-[#F5F1E8]"
                          }`}
                        >
                          Filer ({Math.round(venueConfig.tax.section236CB.filerRate * 100)}%)
                        </button>
                        <button
                          type="button"
                          aria-pressed={!isFiler}
                          onClick={() => setIsFiler(false)}
                          className={`min-h-[44px] px-4 text-xs sm:text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            !isFiler
                              ? "bg-[#D4AF37] text-[#0D0D0D]"
                              : "text-[#A7A093] hover:text-[#F5F1E8]"
                          }`}
                        >
                          Non-Filer ({Math.round(venueConfig.tax.section236CB.nonFilerRate * 100)}%)
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 border-t border-[#2A2722] pt-3.5 text-xs leading-relaxed text-[#A7A093]">
                      {venueConfig.tax.section236CB.helperNote}
                    </p>
                  </div>

                  {/* Statutory Compliance Checkbox */}
                  <div className="border border-[#2A2722] bg-[#141316] p-5">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={extraDishRequested}
                        onChange={(e) => setExtraDishRequested(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#D4AF37] shrink-0"
                      />
                      <span className="text-sm text-[#F5F1E8]">
                        Request Extra Dish / Past 10 PM Note{" "}
                        <span className="text-xs text-[#A7A093]">(for inquiry discussion only)</span>
                      </span>
                    </label>

                    {extraDishRequested && (
                      <div
                        role="alert"
                        className="mt-4 border border-[#D4AF37]/45 bg-[#1F1B14] p-4 text-xs leading-relaxed text-[#F5F1E8]"
                      >
                        <p className="flex items-center gap-2 font-semibold text-[#D4AF37] mb-1.5">
                          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{venueConfig.compliance.actName} Notice</span>
                        </p>
                        <p className="text-[#F5F1E8]/90">
                          Public marriage venues in Gujranwala are legally bound to One-Dish service (1 salan, 1 rice, salad/raita, roti/naan, 1 sweet, drinks) and a strict 10:00 PM lights-off limit with zero fireworks or public dowry display. Violations carry fines and sealing by district authorities. We flag this note strictly so our manager can clarify compliant corporate or menu alternatives during your visit.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="btn-hairline inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 px-6 text-sm font-medium cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(4)}
                      className="btn-gold inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 px-8 text-sm font-semibold cursor-pointer"
                    >
                      <span>Continue to Contact &amp; Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </section>
              )}

              {/* STEP 4: Family Contact & Submit */}
              {step === 4 && (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby="step-4-heading"
                  className="panel-fade space-y-6 border border-[#2A2722] bg-[#161518] p-5 sm:p-8"
                >
                  <div>
                    <h2 id="step-4-heading" className="font-serif text-2xl text-[#F5F1E8]">
                      Family contact details
                    </h2>
                    <p className="mt-1 text-sm text-[#A7A093]">
                      Generates your printable Inquiry ID and shareable WhatsApp quote receipt immediately.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F1E8] mb-2"
                      >
                        Full Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="e.g. Tariq Mahmood"
                        className="w-full min-h-[48px] border border-[#2A2722] bg-[#0D0D0D] px-4 text-[#F5F1E8] placeholder:text-[#A7A093]/60 focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#E5A95C]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F1E8] mb-2"
                      >
                        Phone / WhatsApp <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="0300-1234567"
                        className="w-full min-h-[48px] border border-[#2A2722] bg-[#0D0D0D] px-4 tabular-nums text-[#F5F1E8] placeholder:text-[#A7A093]/60 focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#E5A95C]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F1E8] mb-2"
                    >
                      Email <span className="text-[#A7A093] font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      className="w-full min-h-[48px] border border-[#2A2722] bg-[#0D0D0D] px-4 text-[#F5F1E8] placeholder:text-[#A7A093]/60 focus:border-[#D4AF37] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#E5A95C]">{errors.email}</p>
                    )}
                  </div>

                  {/* City / Area Quick Chips */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F1E8] mb-2.5">
                      City / Area
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {venueConfig.areas.map((chip) => {
                        const selected = area === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setArea(chip)}
                            className={`min-h-[40px] border px-3.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                              selected
                                ? "border-[#D4AF37] bg-[#D4AF37] font-semibold text-[#0D0D0D]"
                                : "border-[#2A2722] bg-[#0D0D0D] text-[#F5F1E8] hover:border-[#D4AF37]/70"
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                    {area === "Other" && (
                      <input
                        type="text"
                        value={customArea}
                        onChange={(e) => setCustomArea(e.target.value)}
                        placeholder="Enter city or neighborhood (e.g. Wazirabad, Kamoke)"
                        aria-label="Custom city or area"
                        className="mt-3 w-full min-h-[46px] border border-[#2A2722] bg-[#0D0D0D] px-4 text-[#F5F1E8] placeholder:text-[#A7A093]/60 focus:border-[#D4AF37] focus:outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F1E8] mb-2"
                    >
                      Special Notes <span className="text-[#A7A093] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred family visit day, elder seating needs, custom stage ideas, or alternate date..."
                      className="w-full border border-[#2A2722] bg-[#0D0D0D] px-4 py-3 text-[#F5F1E8] placeholder:text-[#A7A093]/60 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#2A2722]">
                    <button
                      type="button"
                      onClick={() => goToStep(3)}
                      className="btn-hairline inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 px-6 text-sm font-medium cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 px-8 text-sm font-semibold disabled:opacity-60 cursor-pointer"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{submitting ? "Generating Quote..." : "Generate Instant Quote"}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Persistent Sticky Estimate Sidebar (Desktop) */}
            <aside
              aria-label="Live event cost estimate"
              className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 border border-[#2A2722] bg-[#161518]/94 backdrop-blur-sm p-6"
            >
              <div className="flex items-center justify-between border-b border-[#2A2722] pb-4">
                <h2 className="font-serif text-xl text-[#F5F1E8]">Live Estimate</h2>
                <span className="border border-[#2B382D] bg-[#141A15] px-2 py-0.5 text-[10px] font-medium text-[#9BB59E]">
                  One-Dish
                </span>
              </div>

              <dl className="mt-4 space-y-2.5 text-sm border-b border-[#2A2722] pb-4">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#A7A093]">Event</dt>
                  <dd className="text-[#F5F1E8] font-medium">{selectedEvent.label}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#A7A093]">Hall</dt>
                  <dd className="text-[#F5F1E8] font-medium">{selectedHall.shortName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#A7A093]">Date</dt>
                  <dd className="text-[#F5F1E8] tabular-nums text-right">
                    {preferredDate ? formatDisplayDate(preferredDate) : "Flexible"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#A7A093]">Guests</dt>
                  <dd className="text-[#F5F1E8] tabular-nums font-medium">
                    {guestCount.toLocaleString("en-PK")}
                  </dd>
                </div>
              </dl>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A7A093]">
                    Food ({selectedMenu.name})
                    <span className="block text-[11px] tabular-nums">
                      {guestCount.toLocaleString("en-PK")} × {formatNumber(selectedMenu.pricePerHead)}
                    </span>
                  </dt>
                  <dd className="tabular-nums text-[#F5F1E8] shrink-0">
                    {formatPKR(breakdown.foodSubtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A7A093]">
                    Generator ({generatorHours} hr)
                  </dt>
                  <dd className="tabular-nums text-[#F5F1E8] shrink-0">
                    {formatPKR(breakdown.generatorSubtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A7A093]">Stage ({selectedStage.name})</dt>
                  <dd className="tabular-nums text-[#F5F1E8] shrink-0">
                    {formatPKR(breakdown.stageSubtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 border-t border-[#2A2722] pt-2.5">
                  <dt className="text-[#A7A093]">Pre-Tax Total</dt>
                  <dd className="tabular-nums font-semibold text-[#F5F1E8] shrink-0">
                    {formatPKR(breakdown.preTaxTotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A7A093]">
                    236CB {isFiler ? "Filer" : "Non-Filer"} ({breakdown.taxPercentLabel})
                    <span className="block text-[10px]">
                      on {formatTaxBaseLabel(breakdown.taxBaseMode)}
                    </span>
                  </dt>
                  <dd className="tabular-nums text-[#F5F1E8] shrink-0">
                    {formatPKR(breakdown.taxAmount)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-[#D4AF37]/45 pt-4">
                <p className="text-[11px] uppercase tracking-[0.1em] text-[#A7A093]">
                  Estimated Grand Total
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold tabular-nums text-[#D4AF37]">
                  {formatPKR(breakdown.grandTotal)}
                </p>
                <p className="mt-2.5 text-[11px] leading-relaxed text-[#A7A093]">
                  Indicative estimate only. No advance fee required to submit a date-hold inquiry.
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>

      {/* Collapsible Mobile Live Estimate Bar (only while inside wizard steps) */}
      {!submittedQuote ? (
        <div className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#2A2722] bg-[#0D0D0D]/96 backdrop-blur-md safe-bottom-bar">
          {mobileSummaryOpen && (
            <div className="border-b border-[#2A2722] bg-[#161518] px-4 py-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#A7A093]">
                  Food ({guestCount.toLocaleString("en-PK")} × {formatNumber(selectedMenu.pricePerHead)})
                </span>
                <span className="tabular-nums text-[#F5F1E8]">{formatPKR(breakdown.foodSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A7A093]">Generator ({generatorHours} hr)</span>
                <span className="tabular-nums text-[#F5F1E8]">
                  {formatPKR(breakdown.generatorSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A7A093]">Stage ({selectedStage.name})</span>
                <span className="tabular-nums text-[#F5F1E8]">{formatPKR(breakdown.stageSubtotal)}</span>
              </div>
              <div className="flex justify-between border-t border-[#2A2722] pt-2">
                <span className="text-[#A7A093]">Pre-Tax Total</span>
                <span className="tabular-nums font-medium text-[#F5F1E8]">
                  {formatPKR(breakdown.preTaxTotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A7A093]">
                  Sec 236CB {isFiler ? "Filer" : "Non-Filer"} ({breakdown.taxPercentLabel} on{" "}
                  {formatTaxBaseLabel(breakdown.taxBaseMode)})
                </span>
                <span className="tabular-nums text-[#F5F1E8]">{formatPKR(breakdown.taxAmount)}</span>
              </div>
            </div>
          )}

          <button
            type="button"
            aria-expanded={mobileSummaryOpen}
            onClick={() => setMobileSummaryOpen((o) => !o)}
            className="flex min-h-[56px] w-full items-center justify-between px-4 py-2.5 text-left cursor-pointer"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
                {selectedHall.shortName} · {guestCount.toLocaleString("en-PK")} guests ·{" "}
                {isFiler ? "Filer" : "Non-Filer"}
              </p>
              <p className="tabular-nums font-serif text-xl font-semibold text-[#D4AF37]">
                {formatPKR(breakdown.grandTotal)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 border border-[#2A2722] bg-[#161518] px-3 py-1.5 text-xs text-[#F5F1E8]">
              <span>Details</span>
              {mobileSummaryOpen ? (
                <ChevronDown className="h-3.5 w-3.5 text-[#D4AF37]" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5 text-[#D4AF37]" />
              )}
            </span>
          </button>
        </div>
      ) : (
        <MobileConversionBar hidden />
      )}
    </>
  );
}
