"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  MessageCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { venueConfig } from "@/config/venueConfig";
import { formatDisplayDate, formatPKR, formatTaxBaseLabel } from "@/lib/quote";
import {
  buildQuoteSummaryText,
  buildWhatsAppHref,
  type QuoteSummaryData,
} from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

export type WebhookSyncStatus = "idle" | "synced" | "demo_local" | "offline" | "timeout";

interface QuoteReceiptCardProps {
  quote: QuoteSummaryData;
  syncStatus: WebhookSyncStatus;
  onEdit: () => void;
  onReset: () => void;
}

const syncStatusCopy: Record<WebhookSyncStatus, { label: string; tone: string }> = {
  idle: { label: "Quote generated locally", tone: "text-[#A7A093] border-[#2A2722]" },
  synced: { label: "Logged to booking sheet", tone: "text-[#9BB59E] border-[#2B382D]" },
  demo_local: {
    label: "Demo mode · Ready to share on WhatsApp / PDF",
    tone: "text-[#D4AF37] border-[#D4AF37]/40",
  },
  offline: {
    label: "Offline safe · Quote preserved locally",
    tone: "text-[#D4AF37] border-[#D4AF37]/40",
  },
  timeout: {
    label: "Sheet delayed · Quote ready to share directly",
    tone: "text-[#D4AF37] border-[#D4AF37]/40",
  },
};

export function QuoteReceiptCard({
  quote,
  syncStatus,
  onEdit,
  onReset,
}: QuoteReceiptCardProps) {
  const [copied, setCopied] = useState(false);

  const b = quote.breakdown;
  const plainText = buildQuoteSummaryText(quote);
  const whatsappHref = buildWhatsAppHref(plainText);
  const statusMeta = syncStatusCopy[syncStatus];

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(plainText);
      } else {
        const ta = document.createElement("textarea");
        ta.value = plainText;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="panel-fade mx-auto max-w-3xl">
      {/* Calm sync status badge (hidden on print) */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F1E8]">
            Your family estimate is ready
          </h2>
          <p className="text-sm text-[#A7A093] mt-1">
            Save, print, or forward this summary straight into your family WhatsApp group.
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-2 border bg-[#161518] px-3 py-1.5 text-xs ${statusMeta.tone}`}
        >
          <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
          <span>{statusMeta.label}</span>
        </span>
      </div>

      {/* Shareable Invitation-Style Quote Receipt */}
      <article
        aria-label={`Event estimate receipt ${quote.inquiryId}`}
        className="print-receipt relative border border-[#D4AF37]/55 bg-[#141316] p-6 sm:p-9"
      >
        {/* Architectural gold corner marks */}
        <span
          aria-hidden="true"
          className="no-print pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#D4AF37]/60"
        />
        <span
          aria-hidden="true"
          className="no-print pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#D4AF37]/60"
        />
        <span
          aria-hidden="true"
          className="no-print pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#D4AF37]/60"
        />
        <span
          aria-hidden="true"
          className="no-print pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#D4AF37]/60"
        />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#2A2722] pb-6">
          <div>
            <p className="print-accent text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AF37] mb-3">
              Indicative Event Estimate
            </p>
            <BrandLogo variant="receipt" />
            <p className="print-muted text-xs text-[#A7A093] mt-3">
              {venueConfig.location.fullAddress}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="print-muted text-[11px] uppercase tracking-[0.1em] text-[#A7A093]">
              Inquiry ID
            </p>
            <p className="print-accent tabular-nums text-lg font-semibold text-[#D4AF37] mt-0.5 select-text">
              {quote.inquiryId}
            </p>
            <span
              className={`print-badge mt-2 inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium ${
                quote.extraDishRequested
                  ? "border-[#D4AF37]/50 bg-[#1F1B14] text-[#D4AF37]"
                  : "border-[#2B382D] bg-[#141A15] text-[#9BB59E]"
              }`}
            >
              {quote.extraDishRequested ? (
                <>
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  <span>Compliance review flagged</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  <span>Punjab One-Dish Compliant</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Event Snapshot Grid */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-4 border-b border-[#2A2722] py-6 text-sm">
          <div>
            <dt className="print-muted text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
              Event Type
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F1E8]">{quote.eventTypeLabel}</dd>
          </div>
          <div>
            <dt className="print-muted text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
              Hall
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F1E8]">{quote.hallName}</dd>
          </div>
          <div>
            <dt className="print-muted text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
              Preferred Date
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F1E8] tabular-nums">
              {formatDisplayDate(quote.preferredDate)}
            </dd>
          </div>
          <div>
            <dt className="print-muted text-[11px] uppercase tracking-[0.08em] text-[#A7A093]">
              Guests
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F1E8] tabular-nums">
              {quote.guestCount.toLocaleString("en-PK")}
            </dd>
          </div>
        </dl>

        {/* Line-Item Cost Breakdown */}
        <div className="py-6 space-y-3 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-medium text-[#F5F1E8]">
                {quote.menuTierName}{" "}
                <span className="print-muted text-xs text-[#A7A093]">
                  ({quote.menuSubtitle})
                </span>
              </p>
              <p className="print-muted text-xs text-[#A7A093] tabular-nums mt-0.5">
                {quote.guestCount.toLocaleString("en-PK")} guests × {formatPKR(b.menuPricePerHead)}
              </p>
            </div>
            <p className="tabular-nums font-medium text-[#F5F1E8] shrink-0">
              {formatPKR(b.foodSubtotal)}
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-medium text-[#F5F1E8]">Standby Generator Backup</p>
              <p className="print-muted text-xs text-[#A7A093] tabular-nums mt-0.5">
                {quote.generatorHours} hrs × {formatPKR(b.generatorRatePerHour)} / hr
              </p>
            </div>
            <p className="tabular-nums font-medium text-[#F5F1E8] shrink-0">
              {formatPKR(b.generatorSubtotal)}
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-medium text-[#F5F1E8]">Stage &amp; Floral Decor</p>
              <p className="print-muted text-xs text-[#A7A093] mt-0.5">
                {quote.stageTierName} package
              </p>
            </div>
            <p className="tabular-nums font-medium text-[#F5F1E8] shrink-0">
              {formatPKR(b.stageSubtotal)}
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-4 border-t border-[#2A2722] pt-3">
            <p className="print-muted font-medium text-[#A7A093]">Pre-Tax Total</p>
            <p className="tabular-nums font-semibold text-[#F5F1E8] shrink-0">
              {formatPKR(b.preTaxTotal)}
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-[#F5F1E8]">
                {venueConfig.tax.section236CB.label}
              </p>
              <p className="print-muted text-xs text-[#A7A093] tabular-nums mt-0.5">
                {b.isFiler ? "Filer" : "Non-Filer"} ({b.taxPercentLabel}) on{" "}
                {formatTaxBaseLabel(b.taxBaseMode)} ({formatPKR(b.taxBaseAmount)})
              </p>
            </div>
            <p className="tabular-nums font-medium text-[#F5F1E8] shrink-0">
              {formatPKR(b.taxAmount)}
            </p>
          </div>
        </div>

        {/* Grand Total Band */}
        <div className="print-total-row flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-y border-[#D4AF37]/45 bg-[#1B1815] px-5 py-4">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8]">
            Estimated Grand Total (Indicative)
          </span>
          <span className="print-accent font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#D4AF37]">
            {formatPKR(b.grandTotal)}
          </span>
        </div>

        {/* Family Contact Details */}
        {(quote.fullName || quote.phone || quote.area) && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-b border-[#2A2722] pb-5 text-xs">
            {quote.fullName && (
              <div>
                <p className="print-muted uppercase tracking-[0.08em] text-[#A7A093]">
                  Prepared For
                </p>
                <p className="mt-1 font-medium text-[#F5F1E8]">{quote.fullName}</p>
              </div>
            )}
            {quote.phone && (
              <div>
                <p className="print-muted uppercase tracking-[0.08em] text-[#A7A093]">
                  Phone / WhatsApp
                </p>
                <p className="mt-1 font-medium text-[#F5F1E8] tabular-nums select-text">
                  {quote.phone}
                </p>
              </div>
            )}
            {quote.area && (
              <div>
                <p className="print-muted uppercase tracking-[0.08em] text-[#A7A093]">
                  Area
                </p>
                <p className="mt-1 font-medium text-[#F5F1E8]">{quote.area}</p>
              </div>
            )}
          </div>
        )}

        {quote.notes && quote.notes.trim() && (
          <div className="mt-4 text-xs text-[#A7A093]">
            <span className="print-muted uppercase tracking-[0.08em]">Notes: </span>
            <span className="text-[#F5F1E8]">{quote.notes.trim()}</span>
          </div>
        )}

        {/* Section 236CB Helper Note + Footer */}
        <div className="mt-5 space-y-2 text-[11px] leading-relaxed text-[#A7A093]">
          <p className="print-muted">{venueConfig.tax.section236CB.helperNote}</p>
          <p className="print-muted">
            Statutory curfew: 6:30 PM reception · 8:15 PM dinner · 9:45 PM rukhsati · 10:00 PM close ({venueConfig.compliance.actName}).
            {quote.extraDishRequested
              ? " Extra dish / past 10:00 PM request noted for compliance discussion only — venue cannot breach provincial limits."
              : ""}
          </p>
          <p className="print-muted pt-2 border-t border-[#2A2722]/70 tabular-nums">
            Booking Desk (Demo): {venueConfig.contact.phoneDisplay} · {venueConfig.attribution.prefix}{" "}
            {venueConfig.attribution.studioName} ({venueConfig.attribution.studioUrl.replace("https://", "")})
          </p>
        </div>
      </article>

      {/* 3 Primary Receipt Actions (hidden on print) */}
      <div className="no-print mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-hairline flex min-h-[50px] items-center justify-center gap-2 px-4 text-sm font-medium cursor-pointer"
        >
          <Printer className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-hairline flex min-h-[50px] items-center justify-center gap-2 px-4 text-sm font-medium cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#9BB59E]" aria-hidden="true" />
              <span className="text-[#9BB59E]">Copied Summary</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Copy Text Summary</span>
            </>
          )}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex min-h-[50px] items-center justify-center gap-2 px-4 text-sm font-semibold"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Send on WhatsApp</span>
        </a>
      </div>

      {/* Edit / Start Over */}
      <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A7A093]">
        <button
          type="button"
          onClick={onEdit}
          className="underline decoration-[#2A2722] underline-offset-4 hover:text-[#F5F1E8] hover:decoration-[#D4AF37] min-h-[40px] px-1 cursor-pointer"
        >
          Adjust guests, menu, or tax status
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 hover:text-[#F5F1E8] px-1 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Start New Quote</span>
        </button>
      </div>
    </div>
  );
}
