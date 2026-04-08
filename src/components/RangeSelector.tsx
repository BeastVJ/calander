"use client";

import React from "react";
import {
  formatShortDate,
  formatDateDisplay,
  isSameDay,
} from "@/utils/dateUtils";

interface RangeSelectorProps {
  startDate: Date | null;
  endDate: Date | null;
  onClear: () => void;
}

/**
 * Displays the current date range selection with a mini preview.
 * Shows start date, end date, range duration, and a clear button.
 */
export default function RangeSelector({
  startDate,
  endDate,
  onClear,
}: RangeSelectorProps) {
  if (!startDate) {
    return (
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-hover-bg/50 border border-border text-text-muted text-sm">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent-primary opacity-60"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>Click a date to start selecting a range</span>
      </div>
    );
  }

  const sameDay = endDate ? isSameDay(startDate, endDate) : false;
  const dayCount =
    endDate && !sameDay
      ? Math.abs(
          Math.ceil(
            (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
          )
        ) + 1
      : 1;

  return (
    <div className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-accent-primary/5 border border-accent-primary/20 animate-scale-in">
      <div className="flex items-center gap-3 text-sm flex-wrap">
        {/* Start badge */}
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-primary text-white text-xs font-semibold shadow-sm">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <circle cx="12" cy="12" r="10" />
          </svg>
          {formatShortDate(startDate)}
        </span>

        {endDate && !sameDay && (
          <>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text-muted"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>

            {/* End badge */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-secondary text-white text-xs font-semibold shadow-sm">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
              </svg>
              {formatShortDate(endDate)}
            </span>
          </>
        )}

        {/* Day count */}
        <span className="text-xs text-text-muted font-medium">
          {dayCount} {dayCount === 1 ? "day" : "days"}
          {!endDate && " · Click another date for range"}
        </span>
      </div>

      {/* Clear button */}
      <button
        id="clear-selection"
        onClick={onClear}
        className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-all duration-200 active:scale-90"
        aria-label="Clear selection"
        title="Clear selection"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
