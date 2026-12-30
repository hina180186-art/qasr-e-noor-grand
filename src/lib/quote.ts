import { venueConfig, type TaxBaseMode } from "../config/venueConfig";

export interface QuoteInput {
  guestCount: number;
  menuPricePerHead: number;
  generatorHours: number;
  generatorRatePerHour?: number;
  stagePrice: number;
  isFiler: boolean;
  appliesTo?: TaxBaseMode;
  filerRate?: number;
  nonFilerRate?: number;
}

export interface QuoteBreakdown {
  guestCount: number;
  menuPricePerHead: number;
  foodSubtotal: number;
  generatorHours: number;
  generatorRatePerHour: number;
  generatorSubtotal: number;
  stageSubtotal: number;
  preTaxTotal: number;
  taxBaseMode: TaxBaseMode;
  taxBaseAmount: number;
  isFiler: boolean;
  taxRate: number;
  taxPercentLabel: string;
  taxAmount: number;
  grandTotal: number;
}

/**
 * Pure deterministic PKR quote engine.
 * Driven strictly by `venueConfig.tax.section236CB` unless overridden (e.g. in automated math tests).
 */
export function calculateQuoteBreakdown(input: QuoteInput): QuoteBreakdown {
  const taxCfg = venueConfig.tax.section236CB;
  const guestCount = Math.max(0, Math.round(input.guestCount));
  const menuPricePerHead = Math.max(0, Math.round(input.menuPricePerHead));
  const generatorHours = Math.max(0, Math.round(input.generatorHours));
  const generatorRatePerHour =
    input.generatorRatePerHour ?? venueConfig.pricingAddons.generator.ratePerHour;
  const stageSubtotal = Math.max(0, Math.round(input.stagePrice));

  const foodSubtotal = guestCount * menuPricePerHead;
  const generatorSubtotal = generatorHours * generatorRatePerHour;
  const preTaxTotal = foodSubtotal + generatorSubtotal + stageSubtotal;

  const taxBaseMode: TaxBaseMode = input.appliesTo ?? taxCfg.defaultAppliesTo;
  const taxBaseAmount = taxBaseMode === "food" ? foodSubtotal : preTaxTotal;

  const filerRate = input.filerRate ?? taxCfg.filerRate;
  const nonFilerRate = input.nonFilerRate ?? taxCfg.nonFilerRate;
  const taxRate = input.isFiler ? filerRate : nonFilerRate;
  const taxPercentLabel = `${Math.round(taxRate * 100)}%`;
  const taxAmount = Math.round(taxBaseAmount * taxRate);
  const grandTotal = preTaxTotal + taxAmount;

  return {
    guestCount,
    menuPricePerHead,
    foodSubtotal,
    generatorHours,
    generatorRatePerHour,
    generatorSubtotal,
    stageSubtotal,
    preTaxTotal,
    taxBaseMode,
    taxBaseAmount,
    isFiler: input.isFiler,
    taxRate,
    taxPercentLabel,
    taxAmount,
    grandTotal,
  };
}

export function formatPKR(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-PK")} PKR`;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("en-PK");
}

export function formatTaxBaseLabel(mode: TaxBaseMode): string {
  return mode === "food" ? "food subtotal" : "total function bill";
}

export function generateInquiryId(dateObj: Date = new Date()): string {
  const year = dateObj.getFullYear();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `${venueConfig.inquiryPrefix}-${year}-${suffix}`;
}

export function isValidPakistaniPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  // Accept 03XXXXXXXXX (11 digits), 923XXXXXXXXX (12 digits), or 00923XXXXXXXXX (14 digits)
  // Also accept local landline format 055XXXXXXX (10 digits)
  if (/^03\d{9}$/.test(digits)) return true;
  if (/^923\d{9}$/.test(digits)) return true;
  if (/^00923\d{9}$/.test(digits)) return true;
  if (/^055\d{7}$/.test(digits)) return true;
  return false;
}

export function isPeakSeasonDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const parts = isoDate.split("-");
  if (parts.length !== 3) return false;
  const month = Number(parts[1]);
  return (venueConfig.peakSeasonMonths as readonly number[]).includes(month);
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "Flexible / To be decided";
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
