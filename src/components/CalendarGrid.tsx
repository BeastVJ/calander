"use client";

import React, { useMemo, useCallback } from "react";
import DayCell from "./DayCell";
import RangeSelector from "./RangeSelector";
import {
  getDayNames,
  formatMonthYear,
  formatDateKey,
} from "@/utils/dateUtils";

interface CalendarGridProps {
  currentMonth: Date;
  calendarDays: Date[];
  startDate: Date | null;
  endDate: Date | null;
  direction: "next" | "prev" | null;
  noteDateKeys: Set<string>;
  onSelectDate: (date: Date) => void;
  onNextMonth: () => void;
  onPrevMonth: () => void;
  onGoToToday: () => void;
  onClearSelection: () => void;
}

/**
 * Main calendar grid component.
 * Renders month navigation, day headers, and the grid of DayCells.
 */
export default function CalendarGrid({
  currentMonth,
  calendarDays,
  startDate,
  endDate,
  direction,
  noteDateKeys,
  onSelectDate,
  onNextMonth,
  onPrevMonth,
  onGoToToday,
  onClearSelection,
}: CalendarGridProps) {
  const dayNames = useMemo(() => getDayNames(), []);
  const monthLabel = formatMonthYear(currentMonth);

  // Determine animation class based on navigation direction
  const gridAnimClass = useMemo(() => {
    if (direction === "next") return "animate-fade-slide-up";
    if (direction === "prev") return "animate-fade-slide-down";
    return "animate-scale-in";
  }, [direction]);

  const handleDateClick = useCallback(
    (date: Date) => {
      onSelectDate(date);
    },
    [onSelectDate]
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <button
          id="prev-month"
          onClick={onPrevMonth}
          className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-hover-bg transition-all duration-200 active:scale-90"
          aria-label="Previous month"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold tracking-tight text-text-primary">
            {monthLabel}
          </h2>
          <button
            id="go-today"
            onClick={onGoToToday}
            className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-colors duration-200"
          >
            Today
          </button>
        </div>

        <button
          id="next-month"
          onClick={onNextMonth}
          className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-hover-bg transition-all duration-200 active:scale-90"
          aria-label="Next month"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Range Selector Info */}
      <RangeSelector
        startDate={startDate}
        endDate={endDate}
        onClear={onClearSelection}
      />

      {/* Calendar Grid */}
      <div key={monthLabel} className={gridAnimClass}>
        {/* Day Name Headers */}
        <div className="grid grid-cols-7 mb-2">
          {dayNames.map((name) => (
            <div
              key={name}
              className="text-center text-xs font-semibold uppercase tracking-wider text-text-muted py-2"
            >
              {name}
            </div>
          ))}
        </div>

        {/* Day Cells */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date) => {
            const key = formatDateKey(date);
            return (
              <DayCell
                key={key}
                date={date}
                currentMonth={currentMonth}
                startDate={startDate}
                endDate={endDate}
                onClick={handleDateClick}
                hasNote={noteDateKeys.has(key)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
