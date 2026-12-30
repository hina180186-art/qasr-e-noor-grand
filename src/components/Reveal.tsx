"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Zero-rerender IntersectionObserver reveal using GPU-composited transform + opacity.
 * Handles anchor jumps and fast scrolling so no element above/in the viewport stays hidden.
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already visible or scrolled past (e.g. direct hash navigation)
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    el.dataset.ready = "true";
    el.dataset.visible = "false";

    let done = false;
    let observer: IntersectionObserver | null = null;

    const reveal = () => {
      if (done) return;
      done = true;
      el.dataset.visible = "true";
      observer?.disconnect();
      window.removeEventListener("scroll", onCheck);
      window.removeEventListener("hashchange", onCheck);
    };

    const onCheck = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98 || r.bottom <= 0) {
        reveal();
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    window.addEventListener("scroll", onCheck, { passive: true });
    window.addEventListener("hashchange", onCheck);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onCheck);
      window.removeEventListener("hashchange", onCheck);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
