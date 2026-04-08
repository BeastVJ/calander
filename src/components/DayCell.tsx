"use client";

import React, { useMemo } from "react";
import {
  formatDay,
  getHoliday,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isSameMonth,
  isToday as checkIsToday,
  isSameDay,
  formatDateDisplay,
} from "@/utils/dateUtils";

interface DayCellProps {
  date: Date;
  currentMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  onClick: (date: Date) => void;
  hasNote: boolean;
}

/**
 * Individual day cell in the calendar grid.
 * Handles display of day number, range highlighting, holiday markers,
 * today indicator, and hover interactions.
 */
export default function DayCell({
  date,
  currentMonth,
  startDate,
  endDate,
  onClick,
  hasNote,
}: DayCellProps) {
  const dayNumber = formatDay(date);
  const isCurrentMonth = isSameMonth(date, currentMonth);
  const today = checkIsToday(date);
  const holiday = getHoliday(date);

  const isStart = isRangeStart(date, startDate);
  const isEnd = isRangeEnd(date, endDate);
  const inRange = isInRange(date, startDate, endDate);
  const isSingleDay =
    startDate && endDate && isSameDay(startDate, endDate) && isStart;

  // Build the appropriate styles based on state
  const cellClasses = useMemo(() => {
    const base = [
      "relative",
      "w-full",
      "aspect-square",
      "flex",
      "flex-col",
      "items-center",
      "justify-center",
      "rounded-xl",
      "text-sm",
      "font-medium",
      "cursor-pointer",
      "transition-all",
      "duration-200",
      "select-none",
      "group",
    ];

    if (!isCurrentMonth) {
      base.push("text-text-muted", "opacity-40");
    } else if (isStart || isSingleDay) {
      base.push(
        "bg-accent-primary",
        "text-white",
        "shadow-lg",
        "scale-105",
        "z-10"
      );
    } else if (isEnd && !isSingleDay) {
      base.push(
        "bg-accent-secondary",
        "text-white",
        "shadow-lg",
        "scale-105",
        "z-10"
      );
    } else if (inRange) {
      base.push("bg-range-between", "text-accent-primary");
    } else {
      base.push(
        "text-text-primary",
        "hover:bg-hover-bg",
        "hover:scale-105",
        "active:scale-95"
      );
    }

    return base.join(" ");
  }, [isCurrentMonth, isStart, isEnd, isSingleDay, inRange]);

  // Tooltip text
  const tooltipText = useMemo(() => {
    const parts: string[] = [];
    if (today) parts.push("Today");
    if (holiday) parts.push(holiday);
    if (isStart) parts.push("Start");
    if (isEnd && !isSingleDay) parts.push("End");
    if (hasNote) parts.push("📝 Has notes");
    return parts.join(" · ") || formatDateDisplay(date);
  }, [today, holiday, isStart, isEnd, isSingleDay, hasNote, date]);

  return (
    <button
      type="button"
      onClick={() => onClick(date)}
      className={cellClasses}
      data-tooltip={tooltipText}
      aria-label={`${formatDateDisplay(date)}${today ? ", Today" : ""}${holiday ? `, ${holiday}` : ""}`}
      style={
        isStart || isEnd || isSingleDay
          ? {
              boxShadow: isStart
                ? "0 4px 14px rgba(99, 102, 241, 0.35)"
                : "0 4px 14px rgba(139, 92, 246, 0.35)",
            }
          : undefined
      }
    >
      {/* Today ring indicator */}
      {today && !isStart && !isEnd && (
        <span className="absolute inset-1 rounded-lg border-2 border-today-ring animate-pulse-ring pointer-events-none" />
      )}

      {/* Day number */}
      <span className="relative z-10 leading-none">{dayNumber}</span>

      {/* Bottom indicators row */}
      <span className="absolute bottom-1 flex gap-0.5">
        {/* Holiday dot */}
        {holiday && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-holiday"
            title={holiday}
          />
        )}
        {/* Note indicator */}
        {hasNote && (
          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary opacity-70" />
        )}
      </span>
    </button>
  );
}
