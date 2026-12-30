"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { venueConfig } from "@/config/venueConfig";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(venueConfig.faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-[#2A2722] bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2
                id="faq-heading"
                className="font-serif text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-[#F5F1E8]"
              >
                Common questions before a family visit
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7A093] max-w-[34ch]">
                Direct answers on Section 236CB tax invoicing, diesel generator billing, advance holds, and Punjab 10:00 PM curfew rules.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8 border-t border-[#2A2722] divide-y divide-[#2A2722]">
            {venueConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${faq.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#D4AF37] cursor-pointer"
                    >
                      <span className="font-serif text-lg sm:text-xl leading-snug text-[#F5F1E8]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#2A2722] text-[#D4AF37]"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${faq.id}`}
                    className="accordion-content"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#A7A093] max-w-[66ch]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
