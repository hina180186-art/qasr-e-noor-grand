"use client";

import Link from "next/link";
import { Calculator, MessageCircle } from "lucide-react";
import { buildQuickVisitMessage, buildWhatsAppHref } from "@/lib/whatsapp";

interface MobileConversionBarProps {
  /** Allows hiding cleanly on `/book` submission receipt or active checkout screen */
  hidden?: boolean;
}

export function MobileConversionBar({ hidden = false }: MobileConversionBarProps) {
  if (hidden) return null;

  const whatsappHref = buildWhatsAppHref(buildQuickVisitMessage("mobile quick inquiry"));

  return (
    <div
      className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#2A2722] bg-[#0D0D0D]/95 backdrop-blur-md px-3 pt-2.5 safe-bottom-bar"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <Link
          href="/book"
          prefetch={false}
          className="btn-gold flex min-h-[48px] items-center justify-center gap-2 px-3 text-sm font-semibold"
        >
          <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Instant Quote</span>
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-hairline flex min-h-[48px] items-center justify-center gap-2 px-3 text-sm font-medium"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
