"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { venueConfig } from "@/config/venueConfig";
import { buildQuickVisitMessage, buildWhatsAppHref } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  /** Hide the primary CTA when already on the booking wizard to avoid redundant button noise */
  onBookingPage?: boolean;
}

export function Navbar({ onBookingPage = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const whatsappHref = buildWhatsAppHref(buildQuickVisitMessage("header navigation inquiry"));

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "bg-[#0D0D0D]/92 backdrop-blur-md border-b border-[#2A2722]"
          : "bg-[#0D0D0D]/45 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          aria-label={venueConfig.brand.name}
          className="flex items-center min-h-[44px] pr-2 group"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo variant="horizontal" />
        </Link>

        {/* Desktop Single-Row Nav (5 links max) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {venueConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A7A093] transition-colors duration-150 hover:text-[#F5F1E8] py-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Primary Action */}
        <div className="hidden lg:flex items-center gap-3">
          {onBookingPage ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hairline inline-flex h-10 items-center gap-2 px-4 text-sm font-medium"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          ) : (
            <Link
              href="/book"
              prefetch={false}
              className="btn-gold inline-flex h-10 items-center px-5 text-sm font-semibold tracking-[-0.01em]"
            >
              Check Dates &amp; Quote
            </Link>
          )}
        </div>

        {/* Mobile Controls: Compact CTA + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          {!onBookingPage && (
            <Link
              href="/book"
              prefetch={false}
              className="btn-gold hidden sm:inline-flex h-10 items-center px-4 text-xs font-semibold"
            >
              Check Dates
            </Link>
          )}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#2A2722] bg-[#161518]/80 text-[#F5F1E8] transition-colors hover:border-[#D4AF37]"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#2A2722] bg-[#0D0D0D]"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-4 sm:px-6 pt-2 pb-5"
          >
            <ul className="divide-y divide-[#2A2722]">
              {venueConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[52px] items-center justify-between text-base font-medium text-[#F5F1E8] transition-colors hover:text-[#D4AF37]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#A7A093]" aria-hidden="true">
                      Section
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 safe-bottom-bar">
              <Link
                href="/book"
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                className="btn-gold flex min-h-[48px] items-center justify-center px-5 text-sm font-semibold"
              >
                Check Dates &amp; Quote
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-hairline flex min-h-[48px] items-center justify-center gap-2 px-5 text-sm font-medium"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
