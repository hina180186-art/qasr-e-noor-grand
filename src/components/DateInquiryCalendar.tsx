"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { venueConfig } from "@/config/venueConfig";

interface DateInquiryCalendarProps {
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function toIsoDate(year: number, month0: number, day: number): string {
  return `${year}-${pad2(month0 + 1)}-${pad2(day)}`;
}

const emptySubscribe = () => () => {};

/**
 * Custom lightweight inquiry calendar.
 * Zero fake real-time booked/inventory claims; clearly marks Peak Season (Oct–Feb) and Weekends.
 */
export function DateInquiryCalendar({
  selectedDate,
  onSelectDate,
}: DateInquiryCalendarProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Anchor SSR render deterministically to avoid timezone hydration mismatch
  const today = useMemo(() => {
    if (!isClient) {
      return new Date(2026, 11, 30);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, [isClient]);

  const todayIso = toIsoDate(today.getFullYear(), today.getMonth(), today.getDate());

  const initialMonth = useMemo(() => {
    if (selectedDate && /^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      const [y, m] = selectedDate.split("-").map(Number);
      if (y && m) {
        return { year: y, month0: m - 1 };
      }
    }
    return { year: 2026, month0: 11 };
  }, [selectedDate]);

  const [view, setView] = useState(initialMonth);

  const monthOffsetFromToday =
    (view.year - today.getFullYear()) * 12 + (view.month0 - today.getMonth());
  const canGoPrev = monthOffsetFromToday > 0;
  const canGoNext = monthOffsetFromToday < 18;

  const isPeakMonth = (venueConfig.peakSeasonMonths as readonly number[]).includes(
    view.month0 + 1
  );

  const daysGrid = useMemo(() => {
    const firstDay = new Date(view.year, view.month0, 1);
    const daysInMonth = new Date(view.year, view.month0 + 1, 0).getDate();
    // Monday=0 .. Sunday=6
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: Array<{
      iso: string | null;
      day: number | null;
      isPast: boolean;
      isWeekend: boolean;
      isPeak: boolean;
    }> = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push({ iso: null, day: null, isPast: false, isWeekend: false, isPeak: false });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(view.year, view.month0, d);
      const iso = toIsoDate(view.year, view.month0, d);
      const jsDay = dt.getDay();
      const isWeekend = jsDay === 5 || jsDay === 6 || jsDay === 0;
      const isPast = isClient ? iso < todayIso : false;
      cells.push({ iso, day: d, isPast, isWeekend, isPeak: isPeakMonth });
    }

    return cells;
  }, [view.year, view.month0, todayIso, isPeakMonth, isClient]);

  const goPrev = () => {
    if (!canGoPrev) return;
    setView((curr) =>
      curr.month0 === 0
        ? { year: curr.year - 1, month0: 11 }
        : { year: curr.year, month0: curr.month0 - 1 }
    );
  };

  const goNext = () => {
    if (!canGoNext) return;
    setView((curr) =>
      curr.month0 === 11
        ? { year: curr.year + 1, month0: 0 }
        : { year: curr.year, month0: curr.month0 + 1 }
    );
  };

  return (
    <div className="border border-[#2A2722] bg-[#161518] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#2A2722]">
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Previous month"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2722] text-[#F5F1E8] transition-colors hover:border-[#D4AF37] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="text-center">
          <p className="font-serif text-lg sm:text-xl text-[#F5F1E8] tabular-nums">
            {MONTH_NAMES[view.month0]} {view.year}
          </p>
          <p className="text-[11px] text-[#A7A093]">
            {isPeakMonth
              ? "Peak shaadi season (Oct–Feb) · Reserve 6–9 months ahead"
              : "Standard wedding & corporate inquiry window"}
          </p>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Next month"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2722] text-[#F5F1E8] transition-colors hover:border-[#D4AF37] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mt-3 text-center">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#A7A093]"
          >
            {wd}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 mt-1" role="grid" aria-label="Preferred date inquiry calendar">
        {daysGrid.map((cell, idx) => {
          if (!cell.iso || cell.day === null) {
            return <div key={`empty-${idx}`} className="h-11" aria-hidden="true" />;
          }

          const isSelected = cell.iso === selectedDate;
          const dateLabel = `${MONTH_NAMES[view.month0]} ${cell.day}, ${view.year}${
            cell.isPeak ? " — Peak Season" : ""
          }${cell.isWeekend ? " — Weekend" : ""}`;

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={cell.isPast}
              aria-pressed={isSelected}
              aria-label={dateLabel}
              onClick={() => onSelectDate(cell.iso!)}
              className={`relative flex h-11 flex-col items-center justify-center border text-sm tabular-nums transition-colors ${
                cell.isPast
                  ? "border-transparent text-[#A7A093]/30 cursor-not-allowed"
                  : isSelected
                    ? "border-[#D4AF37] bg-[#D4AF37] font-semibold text-[#0D0D0D] cursor-pointer"
                    : cell.isPeak
                      ? "border-[#D4AF37]/30 bg-[#1F1B14] text-[#F5F1E8] hover:border-[#D4AF37] cursor-pointer"
                      : cell.isWeekend
                        ? "border-[#3E3930] bg-[#1C1A1D] text-[#F5F1E8] hover:border-[#D4AF37] cursor-pointer"
                        : "border-[#2A2722]/70 bg-[#111013] text-[#F5F1E8]/90 hover:border-[#D4AF37]/70 cursor-pointer"
              }`}
            >
              <span>{cell.day}</span>
              {!cell.isPast && !isSelected && (cell.isPeak || cell.isWeekend) && (
                <span
                  aria-hidden="true"
                  className={`mt-0.5 h-1 w-1 ${
                    cell.isPeak ? "bg-[#D4AF37]" : "bg-[#A7A093]"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#2A2722] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A7A093]">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 border border-[#D4AF37]/40 bg-[#1F1B14]" aria-hidden="true" />
          Peak Season (Oct–Feb)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 border border-[#3E3930] bg-[#1C1A1D]" aria-hidden="true" />
          Weekend (Fri–Sun)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 border border-[#2A2722] bg-[#111013]" aria-hidden="true" />
          Request Hold
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 bg-[#D4AF37]" aria-hidden="true" />
          Selected
        </span>
      </div>
      <p className="mt-2.5 text-[11px] leading-relaxed text-[#A7A093]/85">
        This inquiry calendar avoids fake live availability claims. Final slot confirmation happens directly during your family visit or WhatsApp desk review.
      </p>
    </div>
  );
}
