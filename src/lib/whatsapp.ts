import { venueConfig } from "../config/venueConfig";
import { formatDisplayDate, formatPKR, formatTaxBaseLabel, type QuoteBreakdown } from "./quote";

export interface QuoteSummaryData {
  inquiryId: string;
  eventTypeLabel: string;
  hallName: string;
  preferredDate: string;
  guestCount: number;
  menuTierName: string;
  menuSubtitle: string;
  stageTierName: string;
  generatorHours: number;
  extraDishRequested: boolean;
  fullName?: string;
  phone?: string;
  email?: string;
  area?: string;
  notes?: string;
  breakdown: QuoteBreakdown;
}

export function buildWhatsAppHref(message: string): string {
  const num = venueConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function buildQuickVisitMessage(context?: string): string {
  const header = `Assalam-o-Alaikum ${venueConfig.brand.name},`;
  const detail = context
    ? `I would like to schedule a private family visit regarding: ${context}.`
    : "I would like to schedule a private family visit and check date availability.";
  return `${header}\n${detail}\nLocation: ${venueConfig.location.fullAddress}\nPlease share available tour times.`;
}

export function buildQuoteSummaryText(data: QuoteSummaryData): string {
  const b = data.breakdown;
  const taxStatus = b.isFiler
    ? `Filer (${b.taxPercentLabel})`
    : `Non-Filer (${b.taxPercentLabel})`;
  const lines = [
    `*${venueConfig.brand.name.toUpperCase()} — EVENT ESTIMATE*`,
    `Inquiry ID: ${data.inquiryId}`,
    `Location: ${venueConfig.location.fullAddress}`,
    ``,
    `Event: ${data.eventTypeLabel}`,
    `Hall: ${data.hallName}`,
    `Preferred Date: ${formatDisplayDate(data.preferredDate)}`,
    `Guests: ${data.guestCount.toLocaleString("en-PK")}`,
    `Menu: ${data.menuTierName} (${formatPKR(b.menuPricePerHead)}/head)`,
    ``,
    `*Cost Breakdown (Indicative)*`,
    `Food Subtotal: ${formatPKR(b.foodSubtotal)}`,
    `Generator (${data.generatorHours} hr × ${formatPKR(b.generatorRatePerHour)}): ${formatPKR(b.generatorSubtotal)}`,
    `Stage & Decor (${data.stageTierName}): ${formatPKR(b.stageSubtotal)}`,
    `Pre-Tax Total: ${formatPKR(b.preTaxTotal)}`,
    `Sec 236CB Tax — ${taxStatus} on ${formatTaxBaseLabel(b.taxBaseMode)}: ${formatPKR(b.taxAmount)}`,
    `*Estimated Grand Total: ${formatPKR(b.grandTotal)}*`,
    ``,
    data.extraDishRequested
      ? `Compliance Note: Extra dish / past 10:00 PM note flagged for discussion under ${venueConfig.compliance.actName}.`
      : `Compliance: Planned as Punjab One-Dish Compliant (close by 10:00 PM).`,
    `Tax Note: ${venueConfig.tax.section236CB.helperNote}`,
  ];

  if (data.fullName) {
    lines.push(``);
    lines.push(`Family Contact: ${data.fullName}${data.phone ? ` (${data.phone})` : ""}`);
  }
  if (data.area) {
    lines.push(`City / Area: ${data.area}`);
  }
  if (data.notes && data.notes.trim()) {
    lines.push(`Notes: ${data.notes.trim()}`);
  }
  lines.push(``);
  lines.push(`Please confirm date availability and private visit slots.`);

  return lines.join("\n");
}
