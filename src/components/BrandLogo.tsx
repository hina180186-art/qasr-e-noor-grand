import { venueConfig } from "@/config/venueConfig";

interface BrandLogoProps {
  /** Compact variant used in tight header/mobile spaces; stacked for Footer & Receipt. */
  variant?: "horizontal" | "stacked" | "receipt";
  className?: string;
}

/**
 * Reusable geometric architectural monogram ("QEN" arch mark) + Playfair wordmark.
 * Reads brand text exclusively from `venueConfig.brand` for 5-minute rebranding.
 * Supports crisp monochrome dark-ink output under `@media print`.
 */
export function BrandLogo({ variant = "horizontal", className = "" }: BrandLogoProps) {
  const isReceipt = variant === "receipt";
  const isStacked = variant === "stacked";

  const markSize = isReceipt ? 44 : isStacked ? 42 : 36;

  return (
    <span
      className={`inline-flex ${
        isStacked ? "flex-col items-start gap-2.5" : "items-center gap-3"
      } ${className}`}
    >
      {/* Inline crisp architectural arch monogram */}
      <svg
        aria-hidden="true"
        width={markSize}
        height={markSize}
        viewBox="0 0 64 64"
        className={`brand-mark shrink-0 ${isReceipt ? "text-[#D4AF37]" : "text-[#D4AF37]"}`}
      >
        <rect
          className="brand-mark-bg"
          width="64"
          height="64"
          fill="#0D0D0D"
        />
        <rect
          className="brand-mark-stroke"
          x="2.5"
          y="2.5"
          width="59"
          height="59"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.6"
        />
        <path
          className="brand-mark-stroke"
          d="M13 52 V30 C13 18 22 10 32 10 C42 10 51 18 51 30 V52"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeOpacity="0.92"
        />
        <line
          className="brand-mark-stroke"
          x1="10"
          y1="52"
          x2="54"
          y2="52"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <circle className="brand-mark-dot" cx="32" cy="10" r="1.8" fill="currentColor" />
        <text
          className="brand-mark-text"
          x="32"
          y="40.5"
          textAnchor="middle"
          fontFamily="Georgia, var(--font-playfair), serif"
          fontSize="14.5"
          fontWeight="600"
          letterSpacing="1.4"
          fill="#F5F1E8"
        >
          {venueConfig.brand.monogram}
        </text>
      </svg>

      {/* Wordmark: Playfair primary + wide-tracked subtitle */}
      <span className="flex flex-col leading-none">
        <span
          className={`brand-wordmark font-serif uppercase tracking-[0.06em] whitespace-nowrap ${
            isReceipt
              ? "text-[1.4rem] sm:text-[1.65rem] text-[#F5F1E8]"
              : isStacked
                ? "text-lg sm:text-[1.3rem] text-[#F5F1E8]"
                : "text-[15px] sm:text-[16px] text-[#F5F1E8]"
          }`}
        >
          {venueConfig.brand.wordmarkPrimary}
        </span>
        {venueConfig.brand.wordmarkSecondary && (
          <span
            className={`brand-subword uppercase tracking-[0.34em] text-[#D4AF37] ${
              isReceipt
                ? "mt-1.5 text-[10px] font-semibold"
                : "mt-1 text-[9px] font-medium"
            }`}
          >
            {venueConfig.brand.wordmarkSecondary}
          </span>
        )}
      </span>
    </span>
  );
}
