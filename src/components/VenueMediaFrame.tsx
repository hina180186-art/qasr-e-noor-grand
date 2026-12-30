"use client";

import type { VenueAssetSlot } from "@/config/assets";

interface VenueMediaFrameProps {
  asset: VenueAssetSlot;
  className?: string;
  /** Ambient background mode (fills parent container without locking aspect ratio). */
  ambientOnly?: boolean;
  /** Eagerly load hero photography above the fold. */
  priority?: boolean;
  /** Enable subtle hover zoom when nested inside an interactive link/button. */
  interactiveZoom?: boolean;
  /** Custom object-position for focal framing. */
  objectPosition?: string;
}

const aspectClassMap: Record<VenueAssetSlot["aspect"], string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
};

export function VenueMediaFrame({
  asset,
  className = "",
  ambientOnly = false,
  priority = false,
  interactiveZoom = false,
  objectPosition = "center",
}: VenueMediaFrameProps) {
  const aspectClass = ambientOnly ? "" : aspectClassMap[asset.aspect];

  if (asset.src) {
    return (
      <div
        className={`relative overflow-hidden bg-[#121114] ${aspectClass} ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset.src}
          alt={ambientOnly ? "" : asset.alt}
          aria-hidden={ambientOnly ? true : undefined}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          style={{ objectPosition }}
          className={`h-full w-full object-cover ${
            interactiveZoom
              ? "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              : ""
          }`}
        />
      </div>
    );
  }

  // Fallback dark surface only if a future rebrand temporarily clears `src`
  return (
    <div
      role={ambientOnly ? undefined : "img"}
      aria-label={ambientOnly ? undefined : asset.alt}
      aria-hidden={ambientOnly ? true : undefined}
      className={`relative overflow-hidden bg-[#131215] ${aspectClass} ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(160deg, #171519 0%, #121113 55%, #17140f 100%)",
      }}
    />
  );
}
