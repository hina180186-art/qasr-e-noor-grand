import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { venueConfig } from "@/config/venueConfig";
import { buildQuickVisitMessage, buildWhatsAppHref } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const whatsappHref = buildWhatsAppHref(buildQuickVisitMessage("footer inquiry"));
  const currentYear = 2026;

  return (
    <footer className="no-print border-t border-[#2A2722] bg-[#0D0D0D] text-[#A7A093]">
      {/* Corridor 1: Brand + Navigation + Halls */}
      <div className="mx-auto max-w-7xl border-b border-[#2A2722]">
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#2A2722]">
          <div className="md:col-span-5 px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
            <div className="mb-5">
              <BrandLogo variant="stacked" />
            </div>
            <p className="text-sm leading-relaxed text-[#A7A093] max-w-[42ch]">
              {venueConfig.brand.footerStatement}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/book"
                prefetch={false}
                className="btn-gold inline-flex min-h-[44px] items-center px-5 text-sm font-semibold"
              >
                Instant Event Quote
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hairline inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-medium"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8] mb-5">
              Explore
            </h2>
            <ul className="space-y-3">
              {venueConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[28px] items-center text-sm text-[#A7A093] transition-colors hover:text-[#F5F1E8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book"
                  prefetch={false}
                  className="inline-flex min-h-[28px] items-center text-sm text-[#D4AF37] transition-colors hover:text-[#F5F1E8]"
                >
                  Booking &amp; Quote Wizard
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8] mb-5">
              Spaces &amp; Timings
            </h2>
            <ul className="space-y-3 text-sm">
              {venueConfig.halls.map((hall) => (
                <li key={hall.id} className="flex items-baseline justify-between gap-4 border-b border-[#2A2722]/60 pb-2.5">
                  <Link
                    href={`/book?hall=${hall.id}`}
                    prefetch={false}
                    className="text-[#F5F1E8] transition-colors hover:text-[#D4AF37]"
                  >
                    {hall.name}
                  </Link>
                  <span className="tabular-nums text-xs text-[#A7A093] shrink-0">
                    {hall.maxGuests.toLocaleString("en-PK")} max
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-2.5 text-xs text-[#A7A093]">
              <Clock className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p>{venueConfig.contact.deskHours}</p>
                <p>{venueConfig.contact.visitHours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corridor 2: Location / Map Slot + Direct Contact Desk */}
      <div className="mx-auto max-w-7xl border-b border-[#2A2722]">
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#2A2722]">
          <div className="md:col-span-7 px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-[#F5F1E8]">
                  {venueConfig.location.addressLine}
                </p>
                <p className="text-xs text-[#A7A093]">
                  {venueConfig.location.cityRegion}
                </p>
              </div>
            </div>

            {venueConfig.location.mapsEmbedUrl ? (
              <div className="space-y-2.5">
                <div className="relative aspect-[16/7] w-full overflow-hidden border border-[#2A2722] bg-[#161518]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center px-6"
                  >
                    <MapPin className="h-5 w-5 text-[#D4AF37]/75" />
                    <p className="font-serif text-base text-[#F5F1E8]/90">
                      {venueConfig.location.addressLine}
                    </p>
                    <p className="text-xs text-[#A7A093]">{venueConfig.location.cityRegion}</p>
                  </div>
                  <iframe
                    title={`${venueConfig.brand.name} — ${venueConfig.location.addressLine}`}
                    src={venueConfig.location.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="relative z-10 h-full w-full bg-transparent opacity-90 transition-opacity hover:opacity-100"
                    style={{ filter: "grayscale(100%) invert(92%) contrast(88%)" }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A7A093]">
                  <span>{venueConfig.location.corridorNote}</span>
                  <a
                    href={venueConfig.location.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#F5F1E8]"
                  >
                    <span>Open Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#2A2722] bg-[#161518] p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#F5F1E8]">
                    Corridor Map Slot (Embed Ready)
                  </p>
                  <p className="text-xs text-[#A7A093] max-w-[46ch]">
                    {venueConfig.location.corridorNote} Paste a Google Maps embed URL in{" "}
                    <code className="text-[#D4AF37]">venueConfig.location.mapsEmbedUrl</code> to activate.
                  </p>
                </div>
                <a
                  href={venueConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hairline inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 px-4 text-xs font-medium text-[#F5F1E8]"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="md:col-span-5 px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F1E8]">
                Booking Desk
              </h2>
              <div className="space-y-2.5 text-sm">
                <a
                  href={venueConfig.contact.phoneHref}
                  className="flex min-h-[36px] items-center gap-2.5 text-[#F5F1E8] transition-colors hover:text-[#D4AF37] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{venueConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[36px] items-center gap-2.5 text-[#F5F1E8] transition-colors hover:text-[#D4AF37] tabular-nums"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {venueConfig.contact.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${venueConfig.contact.email}`}
                  className="flex min-h-[36px] items-center gap-2.5 text-[#A7A093] transition-colors hover:text-[#F5F1E8] break-all"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{venueConfig.contact.email}</span>
                </a>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-[#A7A093]/85 border-t border-[#2A2722] pt-4">
              Events observe the {venueConfig.compliance.actName} (One-Dish limit, no fireworks or public dowry display, 10:00 PM closing). FBR Section 236CB rates are indicative; confirm final terms during your visit.
            </p>
          </div>
        </div>
      </div>

      {/* Corridor 3: Quiet Legal & JUNXION Attribution Baseline */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 pb-24 md:pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A7A093]">
        <p className="tabular-nums">
          © {currentYear} {venueConfig.brand.name}. All rates shown are 2026 indicative benchmarks.
        </p>
        <p>
          {venueConfig.attribution.prefix}{" "}
          <a
            href={venueConfig.attribution.studioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5F1E8]/85 underline decoration-[#2A2722] underline-offset-4 transition-colors hover:text-[#D4AF37] hover:decoration-[#D4AF37]"
          >
            {venueConfig.attribution.studioName} ({venueConfig.attribution.studioUrl.replace("https://", "")})
          </a>
        </p>
      </div>
    </footer>
  );
}
