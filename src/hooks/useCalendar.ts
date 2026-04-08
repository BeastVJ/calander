"use client";

import { useState, useCallback, useMemo } from "react";
import {
  getCalendarDays,
  getNextMonth,
  getPrevMonth,
  isBefore,
  isSameDay,
  formatDateKey,
  getRangeDateKeys,
} from "@/utils/dateUtils";

export interface CalendarState {
  currentMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  calendarDays: Date[];
  selectedDateKeys: string[];
  direction: "next" | "prev" | null;
}

export interface CalendarActions {
  goToNextMonth: () => void;
  goToPrevMonth: () => void;
  goToToday: () => void;
  selectDate: (date: Date) => void;
  clearSelection: () => void;
}

/**
 * Core calendar logic hook.
 * Manages month navigation, date selection, and range computation.
 */
export function useCalendar(): CalendarState & CalendarActions {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [direction, setDirection] = useState<"next" | "prev" | null>(null);

  const calendarDays = useMemo(
    () => getCalendarDays(currentMonth),
    [currentMonth]
  );

  const selectedDateKeys = useMemo(
    () => getRangeDateKeys(startDate, endDate),
    [startDate, endDate]
  );

  const goToNextMonth = useCallback(() => {
    setDirection("next");
    setCurrentMonth((prev) => getNextMonth(prev));
  }, []);

  const goToPrevMonth = useCallback(() => {
    setDirection("prev");
    setCurrentMonth((prev) => getPrevMonth(prev));
  }, []);

  const goToToday = useCallback(() => {
    setDirection(null);
    setCurrentMonth(new Date());
  }, []);

  /**
   * Date selection logic:
   * - If no start date: set start date
   * - If start date and no end date: set end date (ensuring start < end)
   * - If both selected: reset and start new selection
   */
  const selectDate = useCallback(
    (date: Date) => {
      if (!startDate || (startDate && endDate)) {
        // Start new selection
        setStartDate(date);
        setEndDate(null);
      } else {
        // Set end date
        if (isSameDay(date, startDate)) {
          // Same day selected - treat as single day selection
          setEndDate(date);
        } else if (isBefore(date, startDate)) {
          // Clicked before start - swap
          setEndDate(startDate);
          setStartDate(date);
        } else {
          setEndDate(date);
        }
      }
    },
    [startDate, endDate]
  );

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  return {
    currentMonth,
    startDate,
    endDate,
    calendarDays,
    selectedDateKeys,
    direction,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    selectDate,
    clearSelection,
  };
}
