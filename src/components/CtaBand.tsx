import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { buildQuickVisitMessage, buildWhatsAppHref } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";

const trustPoints = [
  "Free family walkthrough",
  "Instant WhatsApp & PDF estimate",
  "No advance payment to check dates",
];

export function CtaBand() {
  const whatsappHref = buildWhatsAppHref(
    buildQuickVisitMessage("scheduling a private family visit")
  );

  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[#111013] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border border-[#2A2722] bg-[#161518] p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-7">
                <h2
                  id="cta-heading"
                  className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-[#F5F1E8]"
                >
                  Prepare your exact family budget before you visit GT Road
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#A7A093] max-w-[54ch] leading-relaxed">
                  Walk into your hall inspection with a clear PKR estimate, standby generator allowance, and Section 236CB tax breakdown already agreed across your family.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <Link
                  href="/book"
                  prefetch={false}
                  className="btn-gold flex min-h-[52px] w-full items-center justify-center px-6 text-sm font-semibold tracking-[-0.01em]"
                >
                  Build Instant Event Quote
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hairline flex min-h-[52px] w-full items-center justify-center gap-2 px-6 text-sm font-medium"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Book Private Family Visit on WhatsApp</span>
                </a>
              </div>
            </div>

            <ul className="mt-8 pt-6 border-t border-[#2A2722] flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-7 text-xs sm:text-[13px] text-[#A7A093]">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
